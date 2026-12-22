# Beaumont Paving

Commercial asphalt paving lead-generation site for Beaumont, TX and the Golden Triangle. Target domain: `beaumontpaving.com`. The site is ready to publish as a public quote and service site.

Beaumont Paving is presented as a local quote and service network that connects property owners with vetted Southeast Texas paving crews. The site does not publish customer reviews, ratings, license numbers, or a street address.

## Phone and brand

Change the tracking number, brand, and domain in `src/config/site.ts`.

## Quote requests

`POST /api/leads` validates the form and stores the request in Postgres when `DATABASE_URL` is set, or in local PGlite otherwise. If `LEAD_WEBHOOK_URL` is set, the saved request is forwarded to that URL. The webhook is optional: quote requests are still saved when it is unset. Leads are not listed on a public page.

## Scripts

```bash
npm install
npm run dev
npm run build
npm start
```

Local development uses `.pglite/`. Do not commit that folder.
