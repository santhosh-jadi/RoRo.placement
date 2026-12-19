# Oracle Cloud Infrastructure (OCI) Always Free Deployment Guide

This guide deploys **RoRo Placement** (Java 21 + Spring Boot 3.4 + PostgreSQL 16 + Redis 7 + Caddy Automatic HTTPS + Static Frontend) on a **single OCI Always Free ARM64 VM (`VM.Standard.A1.Flex`)** with **zero paid resources**.

---

## 1. Create the OCI Always Free VM

1. Sign in to the **Oracle Cloud Console** (choose your **Home Region**; if `Out of host capacity` appears when creating an Ampere A1 VM, switch Availability Domain AD-1/AD-2/AD-3 or reduce to `2 OCPUs / 12 GB RAM` as below).
2. Go to **Compute -> Instances -> Create Instance**:
   - **Name:** `roro-placement-prod`
   - **Image:** **Canonical Ubuntu 24.04 Minimal** or **Ubuntu 22.04 Minimal** (aarch64)
   - **Shape:** **Ampere -> `VM.Standard.A1.Flex`** (`2 OCPUs`, `12 GB RAM` — comfortably inside the 4 OCPU / 24 GB Always Free limit)
   - **Networking:** Default VCN public subnet with **Assign a public IPv4 address** enabled
   - **Boot Volume:** `50 GB` (or up to `200 GB` total Always Free block storage)
   - **SSH Keys:** Upload your `.pub` key or download the generated private key (`ssh-key-*.key`).

---

## 2. Configure OCI VCN Firewall (Security List)

Open **Networking -> Virtual Cloud Networks -> Your VCN -> Subnets -> Public Subnet -> Default Security List -> Add Ingress Rules**:

| Source CIDR | IP Protocol | Destination Port Range | Purpose |
| :--- | :--- | :--- | :--- |
| `<YOUR_IP>/32` *(or `0.0.0.0/0`)* | TCP | `22` | SSH administration |
| `0.0.0.0/0` | TCP | `80` | HTTP -> HTTPS redirect & ACME challenge |
| `0.0.0.0/0` | TCP | `443` | HTTPS (Caddy TLS) |

> **Security Rule:** Do **NOT** open ports `5432` (PostgreSQL), `6379` (Redis), or `8080` (internal Spring Boot) in OCI Security Lists. PostgreSQL and Redis listen only on the internal Docker bridge network (`roro_internal`).

---

## 3. Run the Automated Deployment Script on the VM

First push your latest local commits from your workstation:
```powershell
git push origin main
```

SSH into your OCI Ubuntu VM (`ubuntu@<PUBLIC_IP>`):
```bash
ssh -i /path/to/ssh-key.key ubuntu@<PUBLIC_IP>
```

Run the idempotent deployment script directly (or customize `APP_DOMAIN` first if you have a DNS A record pointing to `<PUBLIC_IP>`):
```bash
curl -fsSL https://raw.githubusercontent.com/santhosh-jadi/RoRo.placement/main/deploy/oci-deploy.sh -o oci-deploy.sh
chmod +x oci-deploy.sh
# Optional custom domain: APP_DOMAIN=roro.yourdomain.com ./oci-deploy.sh
./oci-deploy.sh
```

What the script does automatically:
- Updates Ubuntu and installs Docker + Docker Compose v2.
- Opens ports `22`, `80`, `443` in `ufw` and OCI's default `iptables`.
- Clones/updates `https://github.com/santhosh-jadi/RoRo.placement.git` into `/opt/roro-placement`.
- Generates a fresh `.env` (only if missing) with strong `openssl rand -hex` secrets for PostgreSQL & JWT, disables demo users (`APP_SEED_DEFAULT_USERS=false`) and dev tokens (`APP_EXPOSE_DEV_TOKENS=false`), and configures Caddy for automatic Let's Encrypt HTTPS (`https://<PUBLIC_IP>.sslip.io` or your custom `APP_DOMAIN`).
- Builds [backend/Dockerfile](../backend/Dockerfile) cleanly without mounting `/var/run/docker.sock`.
- Starts PostgreSQL, Redis, Spring Boot (`app`), and Caddy with persistent named volumes and waits until all health checks pass.

---

## 4. Using Your Same-Origin Site vs. Netlify (`https://roro1029.netlify.app/`)

- **Recommended (Same-Origin Single Domain):** Access the full app directly at `https://<your-domain-or-sslip>` (`signup.html`, `login.html`, `index.html`, `/api/*`). No CORS or third-party cookie restrictions apply.
- **If keeping `https://roro1029.netlify.app/`:**
  1. In `/opt/roro-placement/.env`, ensure `APP_CORS_ALLOWED_ORIGINS` includes `https://roro1029.netlify.app` and set `APP_COOKIE_SAME_SITE=None` (with `APP_COOKIE_SECURE=true`), then run `docker compose up -d app`.
  2. In Netlify -> **Environment variables**, set `RORO_API_BASE=https://<your-oci-https-domain>` and redeploy Netlify.

---

## 5. Backups, Restore & Safe Redeployments

**Backup PostgreSQL (safe, live compressed dump):**
```bash
cd /opt/roro-placement && bash deploy/backup-db.sh
```

**Restore PostgreSQL from backup:**
```bash
cd /opt/roro-placement && bash deploy/restore-db.sh backups/roro_placement_<TIMESTAMP>.sql.gz
```

**Zero-Data-Loss Redeployment after code updates:**
```bash
cd /opt/roro-placement
git pull --ff-only origin main
docker compose up -d --build
```
*(Named volumes `roro_pg_data`, `roro_redis_data`, `roro_uploads`, and `roro_caddy_data` persist across rebuilds and container restarts. Never run `docker compose down -v` in production.)*

---

## 6. Optional Remote Sandbox Code Execution (Judge0)
Because the Docker socket is **not** mounted inside the internet-facing `app` container, multi-language server-side grading (`Java`, `C++`, `Python`, `JavaScript`) can be connected to an isolated external Judge0 CE service by setting `EXECUTION_ENGINE=judge0`, `JUDGE0_URL`, and `JUDGE0_API_KEY` in `.env` and restarting `app` (`docker compose up -d app`).
