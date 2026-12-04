#!/bin/sh
# Mise à jour du site sur le serveur : récupère le code, reconstruit, redémarre.
# Usage : cd /opt/apps/bygs && sh deploy.sh
set -eu

cd "$(dirname "$0")"

git pull --ff-only
docker compose build --pull
docker compose up -d
docker image prune -f

docker compose ps
