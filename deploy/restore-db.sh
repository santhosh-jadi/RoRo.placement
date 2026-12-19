#!/usr/bin/env bash
set -euo pipefail

# Safe PostgreSQL restore script from a .sql.gz backup
if [ "$#" -lt 1 ]; then
  echo "Usage: $0 /opt/roro-placement/backups/roro_placement_<timestamp>.sql.gz"
  exit 1
fi

BACKUP_FILE="$1"
APP_DIR="${APP_DIR:-/opt/roro-placement}"

if [ ! -f "${BACKUP_FILE}" ]; then
  echo "Backup file not found: ${BACKUP_FILE}"
  exit 1
fi

cd "${APP_DIR}"
set -a
. ./.env
set +a

echo "Restoring ${BACKUP_FILE} into PostgreSQL database ${POSTGRES_DB:-roro_placement}..."
gunzip -c "${BACKUP_FILE}" | docker compose exec -T postgres psql -v ON_ERROR_STOP=1 -U "${POSTGRES_USER:-roro}" -d "${POSTGRES_DB:-roro_placement}"
echo "Database restore completed successfully."
