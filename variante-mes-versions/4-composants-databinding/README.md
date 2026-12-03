# Atelier 4 — Composants, Data-Binding, contrôle de flux, directives et pipes

Dossier simple : fichiers sources à placer dans un projet Angular 21 (voir le README de l'atelier 3 / les commandes `xcopy`).
Il ne faut PAS toucher `src/main.ts` (il faut juste qu'il démarre `App`, voir ci-dessous).

`src/main.ts` :
```ts
import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
bootstrapApplication(App);
```

## Où voir chaque notion
| Notion | Où |
|---|---|
| Composants | header, nav-bar, profile-user, friends-list, notification-list, footer, conference-list |
| Interpolation `{{ }}` | partout |
| Two-way binding `[(ngModel)]` | 3 champs « Ahmed » (liste des amis) + recherche des conférences |
| `@if` | lien Admin (nav-bar), bouton Afficher/Masquer les notifications |
| `@for` / `@empty` | amis, notifications, conférences |
| Pipes `uppercase`, `date` | titre et date des conférences |
| `[ngClass]` | couleur du bouton S'inscrire (vert / orangé / rouge) |
| `(click)` | S'inscrire (+1 participant), notifications |
