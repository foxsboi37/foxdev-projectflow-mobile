# FOXDEV ProjectFlow Mobile

The mobile-first frontend for FOXDEV ProjectFlow. This repository contains the React web app as an installable Progressive Web App (PWA) and an Android app built with Capacitor; the API remains hosted separately.

## Requirements

- Node.js 22+ and npm 10+
- A running ProjectFlow API, locally or remotely

## Development

```bash
npm install
cp .env.example .env
npm run dev
```

By default, Vite proxies `/api` requests to `http://localhost:4000`. Set `VITE_API_BASE_URL` in `.env` to the API's base URL when using a separately hosted backend, for example `https://api.example.com/api`.

The API must allow credentialed requests from the deployed frontend origin because authentication uses HTTP-only cookies.

## Build an Android APK

In GitHub, open **Actions → Build Android APK → Run workflow** and enter the deployed API base URL, including `/api` (for example `https://api.example.com/api`). Download `app-debug.apk` from the completed run's artifact and install it on an Android device. The debug APK is suitable for testing and sideloading, not Play Store distribution.

The APK bundles the frontend assets, so API requests require an HTTPS API reachable by the device. Capacitor's Android WebView origin is `https://localhost`; configure credentialed CORS to allow that exact origin (and the web client origin) with `Access-Control-Allow-Credentials: true`. Authentication cookies must support cross-site requests (`SameSite=None; Secure; HttpOnly`). The current server configuration only allows its configured web client origin and uses `SameSite=Lax`, so APK login requires corresponding backend configuration changes.

## Build and preview

```bash
npm run typecheck
npm run build
npm run preview
```

Deploy the generated `dist/` directory to a static host configured to serve `index.html` for app routes. Serve over HTTPS to enable installation and service workers.

## Install on mobile

Open the deployed site in a supported mobile browser and use its **Add to Home Screen** or **Install app** action. The app shell is cached for offline startup; API-backed data and actions still require a network connection.

## Stack

React, TypeScript, Vite, Tailwind CSS, React Router, and the ProjectFlow REST API.
