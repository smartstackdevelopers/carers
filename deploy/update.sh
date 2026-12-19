#!/bin/bash
# Updates the live site on the VPS to the latest `main` from GitHub.
# Run on the server:   bash /var/www/carers/deploy/update.sh
#
# 1. backs up the database, 2. pulls the code, 3. rebuilds and restarts the API (PM2 process "carers-api")
# and applies any new database migrations, 4. rebuilds the copy of the website that nginx serves from this server.
# It never replaces website content: vacancies, FAQs and settings edited in the staff dashboard stay as they are.
#
# Everything is inside main() so bash has read the whole script before the pull below can change this file.
set -euo pipefail

main() {
  local APP=/var/www/carers

  echo '== backup =='
  bash "$APP/deploy/backup.sh"

  echo '== code =='
  cd "$APP"
  git fetch origin main
  git merge --ff-only origin/main
  git log --oneline -1

  echo '== API =='
  cd "$APP/backend"
  npm ci --no-audit --no-fund
  npm run build
  node dist/database/migrate.js
  pm2 restart carers-api
  pm2 save >/dev/null

  echo '== website on this server (same-origin /api, so the address in .env.production is not used here) =='
  cd "$APP"
  npm ci --no-audit --no-fund
  VITE_API_URL=/api npm run build

  sleep 4
  curl -fsS -m 10 -o /dev/null -w 'API health: HTTP %{http_code}\n' http://127.0.0.1:4000/api/site
  echo 'Updated.'
}

main "$@"
exit $?
