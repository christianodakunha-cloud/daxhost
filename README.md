# Dax Host

Dax's dark bot-hosting platform, built with **Node.js + Express + EJS**.
One scrolling page with Dashboard, My Bots, Dax AI, Host a Bot, My Web Apps,
Git Web Service, Tutorials, Recovery, Notifications, Wallet, Refer & Earn,
Profile, Bible, Hymnals, and Movies & Songs.

> Honest note: bot hosting on this page is a **demo workspace**, not live
> WhatsApp hosting yet. Deploying a template does not pair a live bot.
> Wallet is **KES 50 for a whole week**, payments checked manually.

## Run it on your computer

```bash
npm install
npm start
```

Then open http://localhost:3000

## Project structure (plain words)

- `server.js` — the engine. Starts Express, loads EJS pages, serves CSS.
- `data/host.js` — all the content in one place: sections, bots, templates,
  wallet price/number, hymns, verse of the day. Edit this file to change the page.
- `views/index.ejs` — the one-page Dax Host platform (all 15 sections).
- `views/404.ejs` — the "page not found" page.
- `views/partials/header.ejs` / `footer.ejs` — top bar, pill nav, footer,
  bottom nav, and the small demo scripts (copy number, Dax AI demo chat).
- `public/css/style.css` — the dark green/blue Dax Host style.
- `render.yaml` — tells Render how to deploy (build `npm install`, start `npm start`).

## Deploy on Render (free)

1. Push this code to GitHub: `christianodakunha-cloud/daxhost`
2. Go to https://render.com → **New → Web Service**
3. Connect the `daxhost` repository, branch `main`
4. Name: `dax-host`, Runtime: **Node**, Plan: **Free**
5. Build command: `npm install`
6. Start command: `npm start`
7. Click **Create Web Service** — Render gives you a `*.onrender.com` link.

Note: GitHub Pages cannot run Express (it only serves static files), which is
why Dax Host deploys on Render, like the portfolio.

## Safety

- The template **BWM-XMD-GO-V2** is blocked with a security warning;
  its Deploy/Pair buttons are disabled on purpose.
- Never share passwords, PINs, or tokens. Payment number shown on the
  Wallet section is for customers to pay KES 50 per week.
