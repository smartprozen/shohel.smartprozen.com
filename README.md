# shohel.smartprozen.com

Portfolio website and CMS for Mohammed Shohel.
Built with Next.js, React, TypeScript and SQLite.

## Live site

https://shohel.smartprozen.com/

## Features

- Public portfolio with projects, services, skills and contact form
- Project case study pages
- Admin panel to manage projects, services, skills, site content and messages
- Image uploads stored on disk
- SQLite database stored in `data/`

## Run locally

```bash
npm install
cp .env.example .env.local
# Set AUTH_SECRET and other values in .env.local
npm run dev
```

Open `http://localhost:3000`.

## Production

```bash
npm run build
npm start
```

On cPanel Node.js hosting, use `server.js` as the application startup file.
Keep `data/` writable and persistent, and set the environment values from `.env.example`.
