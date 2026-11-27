# Prosit 2 — Découvrir Angular

**Question centrale :** pourquoi Angular 21 est-il adapté aux applications web modernes, et quelles sont ses briques essentielles ?

## 1. Qu'est-ce qu'Angular ?
Framework open source créé et maintenu par Google, pour des applications web dynamiques qui appellent généralement une API backend. Usages : SPA, applications d'entreprise, dashboards, applications mobiles (Ionic), PWA.

## 2. Bibliothèque ou framework ?
| Critère | Bibliothèque | Framework |
|---|---|---|
| Contrôle | Le développeur | Le framework |
| Structure | Libre | Imposée ou fortement recommandée |
| Flexibilité | Élevée | Moyenne |
| Fonctionnalités intégrées | Limitées | Très nombreuses |
| Courbe d'apprentissage | Plus faible | Plus élevée |

## 3. Pourquoi Angular en entreprise ?
Architecture organisée, code robuste (TypeScript), nombreuses fonctionnalités intégrées, bonne sécurité, maintenance facilitée, adapté aux projets longs et complexes (ERP, CRM, banque).

## 4. Nouveautés d'Angular 21
Zoneless par défaut, Signal Forms, intégration d'outils IA, Vitest pour les tests, meilleures performances.

## 5. Piliers d'Angular
Composants · Templates · Data binding · Directives · Services · Injection de dépendances · Routing.

## 6. Organisation d'une application
Composants (UI) · Services (logique métier) · Injection de dépendances · Routage · Standalone components · Modèles · Organisation par fonctionnalités.

## Mini-workshop : installer l'environnement et voir l'organisation
```bash
node -v                          # Node.js LTS requis
npm install -g @angular/cli
ng new mon-projet --style=css
cd mon-projet
ng serve                         # http://localhost:4200
```
À observer : `src/main.ts` (démarrage), `src/app/app.ts` (composant racine), `app.config.ts` (providers), `app.routes.ts` (routes), `angular.json`.
