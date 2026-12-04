# BYGS — Front Angular (site vitrine, ébauche)

Conseil en recrutement et placement de personnel **Génie Électrique & BTP**.
Approche directe, placement en CDI / CDD, honoraires au succès.

## Démarrer

Prérequis : Node.js 20.19+ ou 22.12+ (exigence d'Angular 20).

```bash
npm install
npm start          # http://localhost:4200
npm run build      # build de production dans dist/
npm run audit:deps # contrôle des vulnérabilités des dépendances
```

## Pages

| Route             | Contenu                                                                 | Thème            |
|-------------------|-------------------------------------------------------------------------|------------------|
| `/`               | Accueil : « Vous êtes… une entreprise / un professionnel ? »            | Clair            |
| `/entreprises`    | Approche directe, paiement au succès, méthode en 5 étapes, métiers, honoraires, FAQ, formulaire | Blanc  |
| `/professionnels` | Bascule « en poste / disponible », engagements (gratuit, confidentiel), parcours, critères, métiers, FAQ, formulaire | Bleu nuit |

## Structure

```
src/
  styles.css                    charte graphique (variables couleurs, typo, boutons, cartes)
  app/
    app.ts / app.routes.ts      shell + routes (pages intérieures en lazy loading)
    core/
      config/site.config.ts     coordonnées de l'activité (à compléter)
      layout/header, footer
      services/contact.service.ts  envoi des formulaires (stub, à brancher sur l'API)
    shared/
      components/               icon, steps, metiers, faq, contact-form
      data/                     modèles + liste des métiers
    pages/
      home/ entreprises/ professionnels/
        *.content.ts            textes de la page (modifiables sans toucher au HTML)
public/                          logos, favicon
```

## Charte

- Bleu nuit `#0b2152` / `#081636`, bleu électrique `#1b4fb5`, or `#dca41f` (éclair du logo).
- Police Montserrat, **auto-hébergée** via `@fontsource` (aucun appel à Google Fonts : conforme RGPD).
- Entreprises : fond blanc. Professionnels : fond bleu nuit (classe `theme-dark`).

## À valider / compléter avant mise en ligne

- [ ] Coordonnées dans `core/config/site.config.ts` (e-mail, téléphone, zone d'intervention).
- [ ] **Garantie de remplacement** pendant la période d'essai (`entreprises.content.ts`) : à confirmer, c'est un engagement contractuel.
- [ ] Mentions légales et politique de confidentialité (obligatoires : le site collecte des données personnelles).
- [ ] Branchement des formulaires sur l'API ASP.NET Core (`ContactService`) — aujourd'hui **aucune donnée n'est envoyée**.

## Sécurité (déjà en place côté front)

- Aucun `innerHTML` : les icônes SVG sont rendues par liaison d'attributs.
- Formulaires : validation, longueurs maximales, liste blanche explicite des champs envoyés, champ piège anti-robot, consentement explicite.
- Pas de dépôt de CV pour l'instant (l'upload sera géré côté API avec contrôle de type, taille et antivirus).
- Build de production avec hash des fichiers et Subresource Integrity.

## Pistes DevSecOps pour la suite

- En-têtes HTTP servis par ASP.NET Core : `Content-Security-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `frame-ancestors 'none'`.
- CI : `npm ci` + `npm audit`, lint, tests, analyse SAST (CodeQL / Semgrep), scan de secrets (gitleaks), Dependabot.
- API : validation serveur, rate limiting sur `/api/contact`, CORS restreint, journalisation sans données personnelles.
