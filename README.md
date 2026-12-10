# yoomp.com: YOOMP Group

Website of YOOMP LTD (company number 17628148, 124–128 City Road, London), the venture studio behind
[Freekonomist](https://freekonomist.com), [Brainax](https://brainax.io) and [Perpetuas Club](https://perpetuas.io).

A fully static Next.js site: no database, no API keys, no background jobs.

- `/` English, `/ru` Russian. All copy lives in `lib/content.ts`.
- 3D brand icons are pre-rendered PNG/WebP files in `public/3d/` (rendered with three.js, transparent background).
- Old content-factory portal paths (`/login`, `/studio/...` and others) redirect to `/` (see `next.config.ts`).

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

The old content-factory portal is kept in git history. `worker/` (Railway render worker) and `supabase/` SQL are
left in place untouched; they are not used by this site.
