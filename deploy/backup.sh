#!/bin/bash
# Backs up the carers database and the uploaded files (CVs, home page video). Keeps 14 days.
# Runs every night from /etc/cron.d/carers-backup, and before each update (deploy/update.sh).
# Backups are root-only: they hold applicants' personal data.
set -euo pipefail
DIR=/root/backups/daily
STAMP=$(date +%F)

install -d -m 700 /root/backups "$DIR"
sudo -u postgres pg_dump -Fc carers > "$DIR/carers-db-$STAMP.dump"
tar -czf "$DIR/carers-uploads-$STAMP.tar.gz" -C /var/www/carers/backend uploads
chmod 600 "$DIR/carers-db-$STAMP.dump" "$DIR/carers-uploads-$STAMP.tar.gz"
find "$DIR" -name 'carers-*' -mtime +14 -delete

echo "Backup $STAMP: $(stat -c %s "$DIR/carers-db-$STAMP.dump") bytes (database), $(stat -c %s "$DIR/carers-uploads-$STAMP.tar.gz") bytes (uploads)"
