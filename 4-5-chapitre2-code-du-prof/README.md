# Chapitre 2 — Code du prof (Prosits composants, data-binding, directives, communication)

Code **identique** à celui du prof (zip `acc2627-Chapitre2`), seul changement : les dates des
3 conférences à venir sont passées en **2027** (voir ci-dessous).

Un seul projet progressif :

| Prosit du prof | Où voir le code |
|---|---|
| 1 - Notion de composant | `header`, `navbar`, `user-profile`, `friends-list`, `notifications`, `footer` |
| 2 - Data-binding et Signals | `conference-detail` : `signal()`, `{{ }}`, `[value]`, `(input)`, `(click)`, `@if` |
| 3 - Directives, `@if`/`@for`, pipes | `conference-list` : `@if`, `@for`, `uppercase`, `date`, `[ngClass]` |
| 4 - Communication parent -> enfant | `conference-list` passe `[conference]` à `conference-detail` (`@Input()`) |

## Dates
Le prof avait mis des dates en 2026 (15/10, 30/10, 20/11). La page filtre les conférences passées,
donc après le 20/11/2026 plus aucune conférence ne s'affiche. J'ai remplacé par 2027-10-15, 2027-10-30 et 2027-11-20
dans `conference-list.component.ts`. L'« ancienne conférence » reste en 2026 pour montrer le filtre.
