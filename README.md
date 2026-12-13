# FOXDEV ProjectFlow Mobile

The mobile-first frontend for FOXDEV ProjectFlow. This repository contains the React web app as an installable Progressive Web App (PWA); the API remains hosted separately.

## Requirements

- Node.js 20.19+ and npm 10+
- A running ProjectFlow API, locally or remotely

## Development

```bash
npm install
cp .env.example .env
npm run dev
```

By default, Vite proxies `/api` requests to `http://localhost:4000`. Set `VITE_API_BASE_URL` in `.env` to the API's base URL when using a separately hosted backend, for example `https://api.example.com/api`.

The API must allow credentialed requests from the deployed frontend origin because authentication uses HTTP-only cookies.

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
