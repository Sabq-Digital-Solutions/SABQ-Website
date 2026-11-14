# SABQ

The SABQ marketing site is built with Next.js App Router, React, and Tailwind CSS.

## Development

```sh
npm install
npm run dev
```

The site runs at `http://localhost:3000`.

## Production

```sh
npm run build
npm run start
```

Deploy to a host that supports Next.js. Copy `.env.example` to `.env.local` and set
`NEXT_PUBLIC_SITE_URL` to the canonical HTTPS origin before building for deployment.
This enables canonical URLs, absolute Open Graph image URLs, and the sitemap.

## Structure

- `src/app/` contains the root layout and the home, about, services, work, and contact routes.
- `src/components/site/` contains shared marketing sections and navigation.
- `src/content/site.ts` is the single source for site navigation and marketing content.
- Page metadata is exported from each route; images use `next/image` and fonts use `next/font`.

The contact form currently demonstrates client-side validation and confirmation only. Connect
it to a server action or a contact service before using it to receive customer inquiries.
