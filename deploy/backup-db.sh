#!/usr/bin/env bash
set -euo pipefail

# Compressed PostgreSQL backup preserving existing production database
APP_DIR="${APP_DIR:-/opt/roro-placement}"
BACKUP_DIR="${BACKUP_DIR:-${APP_DIR}/backups}"
TIMESTAMP="$(date -u +%Y%m%dT%H%M%SZ)"

cd "${APP_DIR}"
set -a
. ./.env
set +a

mkdir -p "${BACKUP_DIR}"
OUT_FILE="${BACKUP_DIR}/roro_placement_${TIMESTAMP}.sql.gz"

docker compose exec -T postgres pg_dump -U "${POSTGRES_USER:-roro}" -d "${POSTGRES_DB:-roro_placement}" --no-owner --clean --if-exists | gzip -9 > "${OUT_FILE}"
chmod 600 "${OUT_FILE}"
echo "Backup created: ${OUT_FILE}"
