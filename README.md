# Sandhu Fitness Center website

Static site built with Astro and Three.js. No backend or database.

```
npm install
npm run dev       # http://localhost:4321
npm run build     # output in dist/
```

## Where to change things

| What | File |
| --- | --- |
| Phone, WhatsApp, address, hours, ratings, fees | `src/data/site.ts` |
| Program pages (text, sample weeks, photos) | `src/data/programs.ts` |
| Calculators (text and list) | `src/data/tools.ts`, one component each in `src/components/tools/` |
| Photos | `src/assets/` (keep the file names and the pages update) |
| Colours and type | `src/styles/global.css` |
| 3D barbell | `src/scripts/barbell.ts` |

`sitemap-index.xml`, `robots.txt`, `llms.txt` and the schema are generated from the same data on every build.

## Before going live

1. Set the `SITE_URL` environment variable to the real domain, for example `https://www.example.com`. Canonical links, the sitemap and share images use it. On Vercel or Netlify the site falls back to the host's own URL.
2. Confirm which days the gym opens, then fill `confirmedDays` in `src/data/site.ts`. Hours are left out of the schema until then.
3. Confirm that 082228 00555 is on WhatsApp.
4. Fill in `price` for each plan, or leave `null` to keep the "Ask the fee" button.
5. Replace the stock photos in `src/assets/` with photos of the gym.
6. Submit the sitemap in Google Search Console and add the website link to the Google Business Profile.

## Credits

Photos are from Unsplash, under the Unsplash License. Fonts are Anybody, Anek Latin and Anek Devanagari, under the SIL Open Font License.

## Deploying with Docker

The site runs as one small container, bound to `127.0.0.1:4500`, behind the host's nginx.

```
echo "SITE_URL=https://your-domain" > .env
docker compose up -d --build
```

To move to a real domain: point its DNS at the server, change `SITE_URL` in `.env`, rebuild, then add the domain to the nginx site and issue a certificate. Remove the `X-Robots-Tag: noindex` line from the nginx site too, because it keeps the temporary address out of Google.
