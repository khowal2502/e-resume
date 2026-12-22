# Krishna Khowal - E-Resume

Elegant, animated personal website showcasing Engineering Leadership and AI expertise, deployed on Cloudflare Workers.

## Local Development

```bash
# Install dependencies
npm install

# Run locally
npm run dev

# Visit: http://localhost:8787
```

## Deployment

### Option 1: Cloudflare Workers

```bash
# Install wrangler
npm install -g wrangler

# Authenticate
wrangler login

# Deploy
npm run deploy
```

### Option 2: Static Hosting

Simply serve `index.html` from any static host (GitHub Pages, Netlify, Vercel, etc.)

```bash
# Python 3
python3 -m http.server 8000

# Node
npx http-server

# Visit: http://localhost:8000
```

## Features

- **Minimalist Design** - Clean, elegant aesthetic with gradient theme
- **Smooth Animations** - Fade-ins, slides, and staggered scroll effects
- **Responsive** - Adapts to mobile, tablet, and desktop
- **Fast** - Self-contained HTML/CSS/JS, no external dependencies
- **Cloudflare Ready** - Deployable as a Worker with single-line fetch handler

## Browser Support

Modern browsers (Chrome, Firefox, Safari, Edge). Requires ES6+ support.

## License

MIT
