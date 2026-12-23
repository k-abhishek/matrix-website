# Matrix Marketing Website

Independent React + TypeScript + Vite marketing website for the **Matrix** AI Workspace (`AI-Matrix` & `AI-Matrix-backend`).

## Documentation

- [`FEATURE_INVENTORY.md`](./FEATURE_INVENTORY.md) — Verified inventory of implemented Matrix features, routes, APIs, and availability status.
- [`WEBSITE_CONTENT_PLAN.md`](./WEBSITE_CONTENT_PLAN.md) — Positioning, messaging, and section plan derived from the feature inventory.

## Environment Configuration

Copy `.env.example` to `.env` and configure your public application URLs:

```bash
cp .env.example .env
```

| Variable | Description | Default |
| --- | --- | --- |
| `VITE_APP_URL` | Base URL of the `AI-Matrix` web application | `http://localhost:5173` |
| `VITE_LOGIN_PATH` | Sign-in route on the Matrix app | `/login` |
| `VITE_SIGNUP_PATH` | Sign-up route on the Matrix app | `/login` |
| `VITE_SITE_URL` | Public canonical URL of this marketing site | `https://matrix.example.com` |

## Installation & Development

```bash
npm install
npm run dev
```

The development server runs independently on `http://localhost:5174` (configured in `vite.config.ts`).

## Typechecking & Production Build

```bash
npm run typecheck
npm run build
npm run preview
```

The production bundle is output to `dist/`.

## Deployment

Because `matrix-website` has zero runtime dependencies on `AI-Matrix` or `AI-Matrix-backend`, you can deploy `dist/` to any static host (Vercel, Cloudflare Pages, Netlify, or S3/CloudFront):

- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Environment variables:** Set `VITE_APP_URL` to your deployed Matrix app URL (e.g. `https://ai-matrix-dun.vercel.app`).
