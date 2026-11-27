# Prosit 3 — Découvrir la notion de composant

Code **identique** à celui du prof (branche `seance1-prosit3`), sans les fichiers de config.
Dossier simple : `src/app/`, `src/main.ts`, `src/styles.css`.

## Deux étapes dans la démo du prof
1. **Un seul composant** (état actuel de `app.html`) : tout est dans `acceuil/` -> on voit le problème de maintenance.
   ```html
   <app-acceuil />
   ```
2. **Page décomposée en composants** : la version « composants » est déjà dans le code, mise en commentaire.
   Dans `app.html`, remplacer par :
   ```html
   <app-nav-bar />
   <app-home />
   <app-footer />
   ```
   Dans `app.ts`, remplacer l'import et le tableau `imports` par :
   ```ts
   import { Component, signal } from '@angular/core';
   import { RouterOutlet } from '@angular/router';
   import { NavBarComponent } from './nav-bar/nav-bar';
   import { HomeComponent } from './home/home';
   import { FooterComponent } from './footer/footer';

   @Component({
     selector: 'app-root',
     imports: [NavBarComponent, HomeComponent, FooterComponent, RouterOutlet],
     templateUrl: './app.html',
     styleUrl: './app.css'
   })
   export class App {
     protected readonly title = signal('MyFirstApp');
   }
   ```

## Arborescence
```
App
├── NavBarComponent
├── HomeComponent
│   ├── WelcomeBunner
│   ├── Search
│   ├── ConferenceList
│   └── (CalendarComponent + SpeakerComponent)
└── FooterComponent
```
