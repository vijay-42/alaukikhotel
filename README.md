# Alaukik Hotel Shirdi — website

Static Next.js site for https://alaukikhotel.com. No server, database or CMS:
`npm run build` produces plain HTML/CSS/JS in `out/` that can be uploaded to any host.

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Install dependencies (first time only) |
| `npm run dev` | Local preview at http://localhost:3000 with live reload |
| `npm run images` | Re-generate optimised WebP photos after adding/replacing files in `assets/photos/` |
| `npm run build` | Build the final static site into `out/` |

## Editing content

| What | File |
| --- | --- |
| Phone, WhatsApp, email, address, booking link, ratings | `src/lib/site.ts` |
| Rooms (names, descriptions, photos, features) | `src/data/rooms.ts` |
| Aarti / temple timings | `src/data/aarti.ts` |
| FAQs, attractions, amenities, reviews, tour itinerary | `src/data/content.ts` |
| Shirdi travel guides | `src/data/guides.ts` |
| Colours, fonts & animations | `src/app/globals.css` (`@theme` block and Motion section) and `src/app/layout.tsx` |

Photos: put the original JPG in `assets/photos/` (name it like `lobby.jpg`), run `npm run images`,
then use it with `<Photo name="lobby" alt="…" />`.

## Deploying

Upload the contents of `out/` to the web root.

- **Apache / cPanel / GoDaddy / Hostinger**: `out/.htaccess` handles HTTPS, 301 redirects from old URLs and caching.
- **Netlify / Cloudflare Pages**: `out/_redirects` handles the old-URL redirects. Build command `npm run build`, output `out`.
- **Vercel**: `vercel.json` handles redirects.

After going live: submit `https://alaukikhotel.com/sitemap.xml` in Google Search Console and Bing Webmaster Tools.

## SEO / AI-search features

- Per-page titles, descriptions, canonical URLs, Open Graph images
- Schema.org JSON-LD: Hotel, HotelRoom, Restaurant, Store, FAQPage, BreadcrumbList, Article, TouristTrip
- `sitemap.xml` (with images), `robots.txt` (AI crawlers allowed), `llms.txt`
- Old GoDaddy URLs (`/accomodation-1`, `/t-and-c`, `/aroma-menu`) redirect to the new pages
