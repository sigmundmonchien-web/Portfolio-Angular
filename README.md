# Portfolio v1 — Angular

Première version de mon portfolio, réalisée en **Angular** pendant ma formation de développeuse web (BES Webdeveloper, IPEFA Seraing, 2025-2026).

Je la garde comme **démo de mon parcours** : elle montre d'où je suis partie. La version actuelle, au design « Nocturne », est réécrite en React : [Portfolio-React](https://github.com/sigmundmonchien-web/Portfolio-React).

> Développé avec l'aide de Claude (Anthropic), un assistant IA utilisé pour proposer du code, le relire et rédiger les commentaires qui expliquent son fonctionnement.

## Ce que fait cette version

- Site en **5 pages** avec le routeur Angular : accueil, à propos, portfolio, services, contact
- **Projets, compétences et technologies chargés depuis une API PHP** (le back-office qui les gère est dans [Portfolio-MVC](https://github.com/sigmundmonchien-web/Portfolio-MVC))
- **Formulaire de contact** en formulaire réactif (Reactive Forms) avec validation, envoyé à l'API
- **Menu mobile** en CSS pur (case à cocher + `label`), mise en page responsive

## Stack

- Angular 21 : composants standalone, signals, nouveau contrôle de flux (`@if`, `@for`)
- TypeScript, RxJS, `HttpClient`
- CSS global (`src/styles.css`)

## Lancer la démo en local

Il faut l'API [Portfolio-MVC](https://github.com/sigmundmonchien-web/Portfolio-MVC) lancée à côté (voir son README) :

```bash
# dans le dossier Portfolio-MVC
php -S localhost:8000 -t public
```

Puis, dans ce dossier :

```bash
npm install
npm start
```

Le site s'ouvre sur http://localhost:4200. L'adresse de l'API se règle dans `src/environments/` (`environment.development.ts` en local, `environment.ts` pour la production).

## Structure

```
src/app/
├── components/   aboutme, contact, footer, home, my-nav, portfolio, services
├── model/        types des données renvoyées par l'API
├── services/     api.ts : appels à l'API (HttpClient)
├── app.routes.ts routes des 5 pages
└── app.config.ts routeur + HttpClient
```

## Historique

- **Janvier 2026** : version d'origine, connectée à l'API hébergée sur le serveur de l'école
- **Octobre 2026** : remise en état pour la démo (fichiers perdus lors d'une restauration, `HttpClient` non déclaré), branchement sur la nouvelle API v1 et adresse de l'API rendue configurable. Le design et les contenus d'origine sont conservés.
