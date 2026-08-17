#!/bin/bash
# Lance le site YNFLUENS en local et l'ouvre dans le navigateur.
cd "$(dirname "$0")" || exit 1

PORT=8088

# Libère le port s'il est déjà occupé par un lancement précédent
lsof -ti tcp:$PORT | xargs kill -9 2>/dev/null

echo "──────────────────────────────────────────────"
echo "  YNFLUENS — serveur local"
echo "  http://localhost:$PORT"
echo ""
echo "  Laissez cette fenêtre ouverte."
echo "  Pour arrêter : Ctrl + C"
echo "──────────────────────────────────────────────"
echo ""

# Ouvre le navigateur dès que le serveur répond
( for i in $(seq 1 40); do
    if curl -s -o /dev/null "http://localhost:$PORT/"; then
      open "http://localhost:$PORT/"
      break
    fi
    sleep 0.25
  done ) &

python3 server.py
