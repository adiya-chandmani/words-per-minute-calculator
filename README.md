# Words Per Minute Calculator

Free, SEO-friendly microtool website built with Next.js App Router and TypeScript. It helps users calculate words per minute for typing, speaking, reading, and presentation timing.

## Features

- Next.js App Router + TypeScript
- Static-first pages where possible
- Accessible responsive UI
- Routes: `/`, `/about`, `/privacy`, `/terms`, `/contact`
- `robots.txt` and `sitemap.xml` driven by `NEXT_PUBLIC_SITE_URL`

## Getting Started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Then open `http://localhost:3000`.

## Production

Set `NEXT_PUBLIC_SITE_URL` in your hosting platform before deployment.

```bash
npm run build
npm run start
```

## AdSense placeholder

AdSense is intentionally not installed yet because the production domain is not ready. After launch:

1. Connect the final domain.
2. Import the repo into Vercel.
3. Verify the site is indexed and stable.
4. Add AdSense scripts and update the privacy policy.
