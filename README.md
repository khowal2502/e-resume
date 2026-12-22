# madverse

A space for technical experimental apps. Plain static site, served by a Cloudflare Worker (static assets).

## Layout

```
public/
  index.html              home (madverse)
  404.html                not-found page
  about/index.html        About madverse
  about/krishna/          About Krishna (resume page)
  assets/                 shared CSS, JS, favicon, photo
  experiments/<slug>/     one folder per experiment (add as they ship)
```

## Local preview

```bash
python3 -m http.server 8000 --directory public
# http://localhost:8000
```

Or with Wrangler: `npm install && npm run dev` (http://localhost:8787).

## Deploy

```bash
npx wrangler login
npm run deploy
```

Map `madverse.win` to the `madverse` Worker in the Cloudflare dashboard.

## Add an experiment

1. Create `public/experiments/<slug>/index.html`.
2. Add a card for it in the `#experiments` section of `public/index.html` (replace the empty state).
