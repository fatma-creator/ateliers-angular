# Prosit 1 — Découvrir le stack technologique

**Question centrale :** comment choisir les technologies les plus adaptées pour une application Angular de gestion des conférences ?

## Tableau à livrer
| Couche | Technologie proposée | Rôle |
|---|---|---|
| Front-end | Angular 21 (composants Standalone) | Interface utilisateur (SPA) |
| Serveur de développement / build | Vite | Serveur frontend, build rapide |
| Communication | HttpClient (`provideHttpClient()`) | Appels REST vers l'API |
| Backend | Spring Boot (ou NestJS, Node/Express, ASP.NET Core, Symfony) | API REST, logique métier, authentification |
| Base de données | PostgreSQL (ou MySQL, MariaDB, MongoDB) | Stockage des données |

## Questions intermédiaires
- **Pourquoi Angular ?** Structure solide, framework complet, data binding bidirectionnel.
- **Standalone ou NgModules ?** Standalone est la recommandation officielle pour les nouveaux projets ; les NgModules restent utiles pour les applications existantes.
- **Protocole ?** HTTP.
- **Comment Angular parle à une API ?** Avec `HttpClient`, configuré par `provideHttpClient()`.

## Schéma d'architecture
```
 Navigateur
 ┌──────────────────┐   HTTP / JSON (REST)   ┌──────────────────┐   SQL    ┌──────────────┐
 │ Angular 21 (SPA) │ ─────────────────────► │ Backend API      │ ───────► │ Base de      │
 │ HttpClient       │ ◄───────────────────── │ (Spring Boot…)   │ ◄─────── │ données      │
 └──────────────────┘                        └──────────────────┘          └──────────────┘
                                              Authentification (JWT)
```
