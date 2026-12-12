# De Plantuh Man Directory

Agricultural products, services and contacts in Barbados.
Vue 3 + Vite, deployed on Vercel.

## Run it

Needs Node 24.

```
npm install
npm run dev      # http://localhost:5173
npm test
npm run build
```

## Listings

The site shows `src/data/listings.json`, imported from the "Agricultural Directory" spreadsheet.

To update it:

1. In the spreadsheet, open the **Contacts** tab and choose File > Download > Comma-separated values.
2. Run `npm run import -- "path/to/that file.csv"`.
3. Check the change, commit and push. Vercel rebuilds the site.

Only public columns are imported; contact names and notes are left out.
An import replaces the file, so make corrections in the spreadsheet too
(see `docs/data-review-2026-12.md` for those made so far).
Keep each `id` unchanged: it is part of the listing's address (`/contact/<id>`).

### Optional: update without redeploying

Set `VITE_LISTINGS_CSV_URL` (see `.env.example`) to a tab published with
File > Share > Publish to web. Everything in a published tab is public, so make a
separate tab holding only the public columns. If it cannot be read, the site
falls back to `listings.json` and says so.
