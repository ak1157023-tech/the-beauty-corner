# The Beauty Corner

Premium fashion, beauty and jewellery e-commerce platform. Tagline: *Elegance in Every Detail.*

> Status: **Phase 2, step 1** (design system, homepage, backend catalogue foundation).
> The full README (installation, deployment, backups, troubleshooting) is written in Phase 8.

## What is in this repository

```
the-beauty-corner/
├── frontend/   React + Vite website (hosted on GitHub Pages)
├── backend/    Node.js + Express API (hosted on Render) with PostgreSQL migrations (Neon)
├── .github/    Automatic build, test and deploy workflows
└── docs/       Notes
```

## How the website and the backend connect

The website (frontend) asks the API (backend) for products, categories and store settings.
The address of the API is the single setting `VITE_API_URL`.

- **`VITE_API_URL` empty** → the site runs in **preview mode** and shows clearly labelled sample products from
  `frontend/public/sample-catalog.json`. This is only for reviewing the design.
- **`VITE_API_URL` set** → the site reads your real catalogue from the API and preview mode switches off.

Nothing secret is ever placed in the frontend. Database and payment secrets belong only in Render's environment settings.

## Placeholder text you should replace

These texts are starting points, not claims about your business. They can be changed in the database
(`store_settings`) now and from the admin dashboard in Phase 5:

- Announcement bar: "Fashion, beauty and jewellery for every occasion."
- Promo banner: "Beauty, considered."
- Brand story paragraph.
- Facebook, Instagram and Messenger links are intentionally **empty**. They stay hidden until you set them.

## Demo products

`npm run seed:demo` (backend) adds 12 sample products tagged `demo`. It is for design review only and
**must never be run on the live store**.
