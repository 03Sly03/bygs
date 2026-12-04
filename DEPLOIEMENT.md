# Déploiement BYGS — serveur maison + Traefik

Le site est publié sur **https://bygs.fr**. Il tourne dans un conteneur nginx (sans root, système de fichiers en lecture seule)
derrière votre Traefik, qui gère le HTTPS (Let's Encrypt) et les en-têtes de sécurité.

```
Internet ──HTTPS──> Traefik ──> bygs-frontend (nginx :8080, build Angular)
```

## 1. Une seule fois : mettre le code dans un dépôt Git

Sur votre PC, dans `C:\Users\ssmah\Documents\Projects\BYGS` :

```powershell
cd frontend
npm install          # génère package-lock.json (à versionner)
cd ..
git init -b main
git add .
git commit -m "Site vitrine BYGS : front Angular + déploiement Traefik"
git remote add origin <URL de votre dépôt>   # GitHub, GitLab, Gitea…
git push -u origin main
```

Un dépôt **privé** est recommandé.

## 2. Une seule fois : sur le serveur

Prérequis : Docker + Docker Compose v2, Traefik déjà en service sur le réseau `traefik-net`,
et le DNS de `bygs.fr` (enregistrement A, et AAAA si IPv6) qui pointe vers votre IP publique.

```bash
cd /opt/apps
git clone <URL de votre dépôt> bygs
cd bygs
docker compose up -d --build
```

Arborescence obtenue, sur le modèle de vos autres applications :

```
/opt/apps/bygs/
├── docker-compose.yml
├── deploy.sh
└── frontend/
```

Aucun fichier `.env` n'est nécessaire : le domaine (`bygs.fr`), le réseau (`traefik-net`),
l'entrypoint (`websecure`) et le certresolver (`letsencrypt`) sont déjà dans
`docker-compose.yml`. Le `.env` ne sert qu'à surcharger une valeur, par exemple si vos noms
d'entrypoint ou de resolver dans `traefik.yml` sont différents (voir `.env.example`).

> Ne modifiez pas `docker-compose.yml` directement sur le serveur : faites-le sur votre PC,
> puis commit/push, sinon `git pull` sera bloqué.

## 3. Mises à jour

Après chaque `git push` depuis votre PC, sur le serveur :

```bash
cd /opt/apps/bygs
sh deploy.sh
```

## Vérifications

```bash
docker compose ps                     # état « healthy »
docker compose logs -f frontend       # journaux nginx
curl -sI https://bygs.fr | grep -iE "strict-transport|content-security|x-frame"
```

Vous pouvez aussi tester les en-têtes sur https://securityheaders.com et le TLS sur
https://www.ssllabs.com/ssltest/.

## Notes

- **Redirection HTTP → HTTPS** : ce fichier suppose qu'elle est déjà configurée
  globalement dans Traefik (entrypoint `web` redirigé vers `websecure`). Sinon, le site
  ne répond qu'en HTTPS.
- **www** : seul le domaine nu est routé. Pour ajouter `www`, créez l'enregistrement DNS puis
  changez la règle en ``Host(`bygs.fr`) || Host(`www.bygs.fr`)``.
- **Sécurité du conteneur** : utilisateur non-root, `read_only`, `cap_drop: ALL`,
  `no-new-privileges`. Les en-têtes (HSTS, CSP, X-Frame-Options, etc.) sont posés par
  Traefik.
- **Suite** : l'API ASP.NET Core s'ajoutera comme second service dans `docker-compose.yml`,
  routé sur `/api` par Traefik.
