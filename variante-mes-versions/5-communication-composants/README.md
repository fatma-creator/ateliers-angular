# Atelier 5 — Communication entre deux composants imbriqués

Reprend l'atelier 4 et ajoute `ConferenceDetails`, imbriqué dans `ConferenceList`.
Même mode d'emploi que l'atelier 4 (copier `src/app/` et `src/styles.css`, `src/main.ts` démarre `App`).

| Sens | Mécanisme | Où |
|---|---|---|
| Parent → enfant | `input()` + `[conference]="selectedConference"` | `conference-details.ts` / `conference-list.html` |
| Enfant → parent | `output()` + `(registered)="register($event)"` | idem : « S'inscrire » du détail augmente les participants dans la liste |

Cliquer sur une carte la sélectionne (bordure bleue) et remplit le « Détail de la conférence ».
