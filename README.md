# Azur Dolphin Lodge

Marketing website for Azur Dolphin Lodge with a prepared **NightsBridge** booking architecture.

## Stack

- Vite + React + TypeScript
- React Router
- Static build deployed on **Netlify** (the domain stays registered at GoDaddy)

## Scripts

```bash
npm install
npm run dev
npm run build
npm run preview
```

Netlify serves the site. A hard reload of `/lodge` or `/contact` is rewritten to `index.html` with status 200 by [`public/_redirects`](public/_redirects) and [`netlify.toml`](netlify.toml), so React Router can open that page. `public/.htaccess` is not used on Netlify.

## Booking integration

See [BOOKING.md](BOOKING.md). Configuration lives in `src/config/booking.ts` and stays disabled until the client supplies official NightsBridge details.
