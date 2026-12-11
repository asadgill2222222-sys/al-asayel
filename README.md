# Al Asayel Beauty Lounge

A static site for the ladies’ beauty lounge on Al Rayat St, Al Dhait, Ras Al Khaimah.

## Pages

- `about.html`
- `contact.html`
- `faq.html`
- `index.html`
- `inspiration.html`
- `process.html`
- `products.html`
- `services/facials.html`
- `services/hair-colour.html`
- `services/hair.html`
- `services/hairstyles-braids.html`
- `services/nails.html`
- `services/threading-waxing.html`
- `services.html`

Vercel serves `404.html` for missing pages.

## Deploy

Import the repository into Vercel with the **Other** framework preset. Use the repository root, leave install and build commands empty, and serve output from `.`.

The site origin is https://al-asayel.vercel.app/. To switch domains, run this command from the repository root before redeploying.

```sh
node scripts/set-site-url.mjs https://real-domain
```

It updates the origin in page metadata, sitemap.xml, robots.txt and this README. Running it again with the same origin makes no edits.

## Mobile loading

Each responsive WebP image declares its dimensions, candidates in `srcset`, and display width in `sizes`. Preload the hero’s matching candidates with high fetch priority. Images below the hero use lazy loading and asynchronous decoding. The header and hero use two preloaded, self-hosted WOFF2 fonts with `font-display: swap`. All pages share one stylesheet and one deferred script. Use new filenames when replacing immutable cached assets.

## Listing details

The owner still needs to confirm **058 563 1377** for WhatsApp. The **4.5** rating was read live from Google Maps on 10 Dec 2026 and appears without a review count. Images labelled **Style inspiration** are references, not the client’s work.
