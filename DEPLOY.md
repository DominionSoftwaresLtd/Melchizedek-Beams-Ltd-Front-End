# Deploying the Melchizedeck Beams website

The API, database and image-hosting setup is in **`DEPLOY.md` in the back-end repo**. Deploy the API first.

## Vercel (recommended)

1. Push this repo to GitHub, then on <https://vercel.com>: **Add New → Project** → import it.
   Vercel detects Vite: build command `npm run build`, output folder `dist`.
2. **Environment Variables:**
   | Name | Value |
   |---|---|
   | `VITE_API_URL` | `https://<your-api-domain>/api` (e.g. `https://melchizedek-api.onrender.com/api`) |
   | `VITE_ENABLE_DONATIONS` | `false` |
3. Deploy. `vercel.json` already sends every route (`/about`, `/news/...`) to the app and sets cache headers.
4. **Settings → Domains** → add `melchizedeckbeams.co.ke` and `www.melchizedeckbeams.co.ke`, then follow the DNS instructions.
5. Put the final site origin(s) in the API's `FRONTEND_URL` and redeploy the API, or the browser will block API calls (CORS).

`VITE_*` variables are baked in at build time: after changing them, **redeploy**.

## Netlify

Same settings (build `npm run build`, publish `dist`, same env vars). `public/_redirects` handles routing.

## Local development

```bash
cp .env.example .env    # VITE_API_URL=http://localhost:5000/api
npm install
npm run dev             # http://localhost:3000
```

## Images

Photos live in `public/images`. After adding or replacing JPG/PNG files, run `npm run optimize:images`.
It writes compressed `.webp` copies, which the site uses, and regenerates `og-cover.jpg` for social sharing.
