# syntax=docker/dockerfile:1

# --- Étape 1 : build Angular ------------------------------------------------
FROM node:22-alpine AS build
WORKDIR /app

# Dépendances d'abord (cache Docker). package-lock.json fortement recommandé :
# il garantit des versions identiques à celles testées en local.
COPY package.json package-lock.json* ./
RUN if [ -f package-lock.json ]; then npm ci --no-audit --no-fund; \
    else npm install --no-audit --no-fund; fi

COPY . .
RUN npm run build

# --- Étape 2 : service statique ---------------------------------------------
# Image nginx officielle « unprivileged » : tourne sans root, écoute sur 8080.
FROM nginxinc/nginx-unprivileged:stable-alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist/bygs-web/browser /usr/share/nginx/html

EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=3s --retries=3 \
  CMD wget -q --spider http://127.0.0.1:8080/ || exit 1
