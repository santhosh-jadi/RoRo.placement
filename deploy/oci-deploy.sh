#!/usr/bin/env bash
set -euo pipefail

# ==============================================================================
# RoRo Placement - Automated Oracle Cloud Always Free (Ubuntu 22.04/24.04 ARM64)
# Idempotent setup & deployment script (Docker + Compose + Caddy HTTPS + Postgres)
# ==============================================================================

REPO_URL="${REPO_URL:-https://github.com/santhosh-jadi/RoRo.placement.git}"
APP_DIR="${APP_DIR:-/opt/roro-placement}"
BRANCH="${BRANCH:-main}"
APP_DOMAIN="${APP_DOMAIN:-}" # Optional: e.g. roro.example.com (defaults to <PUBLIC_IP>.sslip.io)

if [ "$(id -u)" -ne 0 ]; then
  SUDO="sudo"
else
  SUDO=""
fi

echo "==> [1/9] Updating Ubuntu packages and installing prerequisites..."
$SUDO apt-get update -y
DEBIAN_FRONTEND=noninteractive $SUDO apt-get upgrade -y
$SUDO apt-get install -y ca-certificates curl gnupg git openssl ufw

echo "==> [2/9] Installing Docker Engine and Docker Compose plugin..."
if ! command -v docker >/dev/null 2>&1; then
  $SUDO install -m 0755 -d /etc/apt/keyrings
  . /etc/os-release
  curl -fsSL "https://download.docker.com/linux/ubuntu/gpg" | $SUDO gpg --dearmor -o /etc/apt/keyrings/docker.gpg
  $SUDO chmod a+r /etc/apt/keyrings/docker.gpg
  ARCH="$(dpkg --print-architecture)"
  echo "deb [arch=${ARCH} signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/ubuntu ${VERSION_CODENAME} stable" \
    | $SUDO tee /etc/apt/sources.list.d/docker.list >/dev/null
  $SUDO apt-get update -y
  $SUDO apt-get install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
fi

echo "==> [3/9] Enabling Docker service and verifying Compose v2..."
$SUDO systemctl enable --now docker
if [ -n "${SUDO_USER:-}" ]; then
  $SUDO usermod -aG docker "$SUDO_USER" || true
fi
$SUDO docker compose version

echo "==> [4/9] Configuring firewall (SSH 22, HTTP 80, HTTPS 443 only)..."
$SUDO ufw allow OpenSSH >/dev/null || true
$SUDO ufw allow 80/tcp >/dev/null || true
$SUDO ufw allow 443/tcp >/dev/null || true
$SUDO ufw allow 443/udp >/dev/null || true
$SUDO ufw --force enable >/dev/null || true

# Oracle Cloud Ubuntu images carry default netfilter-persistent REJECT rules before ufw
if command -v iptables >/dev/null 2>&1; then
  for port in 80 443; do
    if ! $SUDO iptables -C INPUT -m state --state NEW -p tcp --dport "$port" -j ACCEPT 2>/dev/null; then
      $SUDO iptables -I INPUT 5 -m state --state NEW -p tcp --dport "$port" -j ACCEPT || true
    fi
  done
  $SUDO netfilter-persistent save 2>/dev/null || true
fi

echo "==> [5/9] Cloning or updating RoRo Placement repository in ${APP_DIR}..."
if [ ! -d "${APP_DIR}/.git" ]; then
  $SUDO mkdir -p "$(dirname "${APP_DIR}")"
  $SUDO git clone --branch "${BRANCH}" "${REPO_URL}" "${APP_DIR}"
  $SUDO chown -R "${USER}:${USER}" "${APP_DIR}" || true
else
  git -C "${APP_DIR}" fetch origin "${BRANCH}"
  git -C "${APP_DIR}" checkout "${BRANCH}"
  git -C "${APP_DIR}" pull --ff-only origin "${BRANCH}"
fi

cd "${APP_DIR}"

echo "==> [6/9] Configuring production .env (never overwrites existing .env)..."
if [ ! -f .env ]; then
  PUBLIC_IP="$(curl -fsS --max-time 5 https://checkip.amazonaws.com 2>/dev/null || curl -fsS --max-time 5 https://api.ipify.org 2>/dev/null || echo "")"
  if [ -n "${APP_DOMAIN}" ]; then
    DOMAIN_HOST="${APP_DOMAIN}"
    SITE_URL="https://${APP_DOMAIN}"
    CADDY_ADDR="${APP_DOMAIN}"
    COOKIE_SECURE="true"
  elif [ -n "${PUBLIC_IP}" ]; then
    DOMAIN_HOST="${PUBLIC_IP}.sslip.io"
    SITE_URL="https://${DOMAIN_HOST}"
    CADDY_ADDR="${DOMAIN_HOST}"
    COOKIE_SECURE="true"
  else
    DOMAIN_HOST="localhost"
    SITE_URL="http://localhost"
    CADDY_ADDR=":80"
    COOKIE_SECURE="false"
  fi

  DB_PASS="$(openssl rand -hex 24)"
  JWT_KEY="$(openssl rand -hex 64)"

  cat > .env <<EOF
POSTGRES_DB=roro_placement
POSTGRES_USER=roro
POSTGRES_PASSWORD=${DB_PASS}
JWT_SECRET=${JWT_KEY}

CADDY_SITE_ADDRESS=${CADDY_ADDR}
APP_FRONTEND_URL=${SITE_URL}
APP_CORS_ALLOWED_ORIGINS=${SITE_URL},https://roro1029.netlify.app
APP_COOKIE_SECURE=${COOKIE_SECURE}
APP_COOKIE_SAME_SITE=Lax

APP_SEED_ENABLED=true
APP_SEED_DEFAULT_USERS=false
APP_EXPOSE_DEV_TOKENS=false

GOOGLE_OAUTH_ENABLED=false
GOOGLE_CLIENT_ID=disabled
GOOGLE_CLIENT_SECRET=disabled

APP_MAIL_ENABLED=false
EXECUTION_ENGINE=auto
JUDGE0_URL=
JUDGE0_API_KEY=
JUDGE0_API_HOST=
EOF
  chmod 600 .env
  echo "Generated new production .env for ${SITE_URL}"
else
  echo "Existing .env preserved (existing DB credentials & volumes untouched)."
fi

set -a
. ./.env
set +a

echo "==> [7/9] Building Docker images..."
$SUDO docker compose build

echo "==> [8/9] Starting Docker Compose stack (preserving persistent volumes)..."
$SUDO docker compose up -d --remove-orphans

echo "==> [9/9] Waiting for container health checks..."
for i in $(seq 1 30); do
  APP_HEALTH="$($SUDO docker inspect --format='{{if .State.Health}}{{.State.Health.Status}}{{else}}starting{{end}}' roro-app 2>/dev/null || echo 'starting')"
  PG_HEALTH="$($SUDO docker inspect --format='{{if .State.Health}}{{.State.Health.Status}}{{else}}starting{{end}}' roro-postgres 2>/dev/null || echo 'starting')"
  REDIS_HEALTH="$($SUDO docker inspect --format='{{if .State.Health}}{{.State.Health.Status}}{{else}}starting{{end}}' roro-redis 2>/dev/null || echo 'starting')"
  if [ "${APP_HEALTH}" = "healthy" ] && [ "${PG_HEALTH}" = "healthy" ] && [ "${REDIS_HEALTH}" = "healthy" ]; then
    break
  fi
  echo "  (${i}/30) postgres=${PG_HEALTH}, redis=${REDIS_HEALTH}, app=${APP_HEALTH}"
  sleep 4
done

echo ""
$SUDO docker compose ps
echo ""
$SUDO docker compose exec -T app curl -fsS http://127.0.0.1:8080/actuator/health || true
echo ""
echo "=================================================================="
echo "RoRo Placement Deployment Complete!"
echo "Application URL : ${APP_FRONTEND_URL}"
echo "Signup Page     : ${APP_FRONTEND_URL}/signup.html"
echo "Login Page      : ${APP_FRONTEND_URL}/login.html"
echo "API Health      : ${APP_FRONTEND_URL}/actuator/health"
echo "=================================================================="
