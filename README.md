# Mazrati Web (Farm Trackers)

An installable web app (PWA) for managing farms, trees and daily field tasks, in **English and Arabic** (with right-to-left layout).
Owners and engineers organise farms and assign work, farmers complete each task with a photo, and everyone follows progress through dashboards and notifications.

Built as a real client project and now kept as a portfolio project. The backend is a separate repository: **[mazrati-api](https://github.com/lenabeqai/mazrati-api)**.

**Live demo:** https://mazrati-web.netlify.app
The demo runs on free hosting, so the server sleeps when idle and the **first request can take about a minute**. Photos uploaded on the demo are deleted when the server restarts.

| Role | Demo login |
|------|------------|
| Admin | admin@mazrati.com / 123456 |
| Owner | lena@mazrati.com / 111111 |
| Farmer | _email / password_ |

## Screenshots

The interface is in Arabic (right-to-left) by default, with an English switch (**En**) in the top bar.

| Login | Owner dashboard |
|:--:|:--:|
| ![Login page](docs/login-desktop.png) | ![Owner dashboard](docs/dashboard-desktop.png) |

| Farms list |
|:--:|
| ![Farms list](docs/farms-list.png) |

Works on phones too (bottom navigation bar on small screens):

| Login | Dashboard | Notifications |
|:--:|:--:|:--:|
| <img src="docs/login-mobile.png" width="220" alt="Login on a phone"> | <img src="docs/dashboard-mobile.png" width="220" alt="Dashboard on a phone"> | <img src="docs/notifications-mobile.png" width="220" alt="Notifications on a phone"> |

## What you can do

| Role | Screens |
|------|---------|
| **Admin** | Create and manage users, create farms, admin dashboard |
| **Owner** | Own dashboard, farms, farm members, trees, assign tasks, tree history with photos, notifications |
| **Engineer** | Trees and tasks of the farms they belong to, assign tasks, tree history |
| **Farmer** | My tasks, complete a task with a photo and a note |

There is no public sign-up: an admin creates every account.

## Tech

- **Angular 18**: standalone components, lazy-loaded routes, `inject()` based guards and interceptors
- **Role-based routing**: a `roleGuard` reads the allowed roles from each route (`data: { roles: [...] }`) and sends other users to their own home page. This is for user experience only; the API checks every request again.
- **HTTP interceptors**: one adds the JWT to every API request, one handles an expired session (401) in one place
- **ngx-translate**: English and Arabic, switching the layout direction and the Bootstrap stylesheet (LTR / RTL)
- **Bootstrap** layout, **ngx-toastr** notifications
- **PWA**: Angular service worker and web manifest, so the app can be installed (data still needs a connection)
- Environment files for the API address, no URLs written into the code
- Unit tests for the guard and the interceptor (Jasmine and Karma)

## Run it locally

Requires Node.js 18.19 or newer and the Angular CLI.

```bash
npm install
```

1. Start the API from [mazrati-api](https://github.com/lenabeqai/mazrati-api) (it runs on `http://localhost:3000`).
2. Check `src/environments/environment.development.ts`:
   ```ts
   export const environment = {
     production: false,
     apiUrl: 'http://localhost:3000/api',
     uploadsUrl: 'http://localhost:3000',
   };
   ```
3. Start the app:
   ```bash
   ng serve
   ```
   Open http://localhost:4200 and log in with the admin you created in the API project.

Bootstrap's two stylesheets (`bootstrap.min.css` and `bootstrap.rtl.min.css`) live in `public/css/`. The language switch changes which one is loaded.

## Tests and build

```bash
ng test            # unit tests
ng build           # production build in dist/mazrati-web/browser
```

The service worker only runs in the production build. To try it locally, serve the build folder, for example `npx http-server dist/mazrati-web/browser -p 8080`.

## Deploy (free)

The demo runs on **Netlify** (this app), **Render** (the [API](https://github.com/lenabeqai/mazrati-api)) and **Supabase** (PostgreSQL), all on free plans.
The build output is a static site, so any static host works (Netlify, Cloudflare Pages, Vercel).

1. Put your API address in `src/environments/environment.ts` (`apiUrl` ending in `/api`, and `uploadsUrl` without it).
2. Build command `ng build`, publish directory `dist/mazrati-web/browser`.
3. Send every path to `index.html` so refreshing a page works. On Netlify, add `public/_redirects` containing `/* /index.html 200`.
4. Add the site's address to `CORS_ORIGINS` in the API's environment, then redeploy the API.

## Project layout

```
src/app/
  auth/            login
  dashboard/       admin and owner dashboards
  farms/           farm list, create farm, farm members
  trees/           tree list, tree history with photos
  tasks/           task list, create task, task details
  notifications/   notification list
  users/           user management (admin)
  guards/          roleGuard, authGuard
  interceptors/    JWT header, session expiry
  services/        language, toast, loading
src/environments/  API address per environment
public/            i18n JSON files (en, ar), Bootstrap CSS, icons, manifest
```

## Design decisions

- **Permissions are enforced by the API.** The guard only avoids empty screens and error toasts; a user who bypasses it still gets 403 from the server.
- **One place for cross-cutting behaviour.** Auth headers and session expiry are interceptors, so no service handles tokens.
- **One toast per failure.** The interceptor only handles an expired session; each component shows the message for its own failed action.
- **Token in `localStorage`**: a known trade-off. The API issues a token that expires after one day. A production setup could use an `httpOnly` cookie with CSRF protection.

## Known limits

- Data screens need a connection (the service worker caches the app shell, not API responses).
- Many generated `.spec.ts` stubs still need real tests.
- On the free demo server, uploaded photos are deleted when the server restarts.
