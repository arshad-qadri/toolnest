# AQ Utility Lab

AQ Utility Lab is a production-minded Next.js App Router site for free online image, text, QR and calculator tools. Image conversion and QR generation happen in the browser; no upload API or database is required.

## Stack

- Next.js 16, React 19 and TypeScript
- Tailwind CSS
- Lucide React icons
- QRCode.js for local QR generation
- Vitest for utility tests

## Run locally

```bash
npm install
Copy-Item .env.example .env.local
npm run dev
```

Then open `http://localhost:3000`.

Useful commands:

```bash
npm run lint
npm test
npm run build
npm run start
```

## Environment variables

The production domain is `https://tools.arshadqadri.site`, separate from the parent portfolio at `https://arshadqadri.site`. `NEXT_PUBLIC_SITE_URL` controls canonical URLs and sitemap URLs; keep it set to the production domain on Vercel. `NEXT_PUBLIC_SITE_NAME` controls the brand name and defaults to `AQ Utility Lab`. `NEXT_PUBLIC_CONTACT_EMAIL` enables a visible email link on the contact page.

Analytics is opt-in through `NEXT_PUBLIC_GA_ID`. The reusable ad slot is disabled by default and only displays a real ad label when both `NEXT_PUBLIC_ADSENSE_ENABLED=true` and `NEXT_PUBLIC_ADSENSE_CLIENT_ID` are configured. Add consent management appropriate to your audience before loading advertising or analytics.

`GOOGLE_SITE_VERIFICATION` adds the Google Search Console verification meta tag.

## Vercel deployment and custom subdomain

1. Import this repository into a new Vercel project. Do not connect it to the existing portfolio project.
2. Add the variables from `.env.example` in the new project's Settings → Environment Variables.
3. Deploy with the default `npm run build` command.
4. In Vercel, open Settings → Domains and add `tools.arshadqadri.site`.
5. At the DNS provider for `arshadqadri.site`, create the record Vercel displays—normally a CNAME for `tools` pointing to `cname.vercel-dns.com`. If Vercel requests an A record instead, use the exact value shown in the Vercel dashboard.
6. Wait for DNS propagation, then confirm Vercel shows the domain as configured and HTTPS/SSL as active.
7. Set `NEXT_PUBLIC_SITE_URL=https://tools.arshadqadri.site`, redeploy, and verify `/sitemap.xml`, `/robots.txt`, canonical tags and the production URL.
8. In Search Console, verify the domain or URL prefix and submit `https://tools.arshadqadri.site/sitemap.xml`.
9. If you use Analytics or AdSense, configure consent, privacy disclosures and the relevant provider settings before enabling them. Add your approved seller line to `public/ads.txt`.

There is no promise of AdSense approval or search ranking. Those depend on Google's review, site quality, content and policy compliance.
