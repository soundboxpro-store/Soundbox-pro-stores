# Soundbox Pro beat store

A lightweight static catalogue for Soundbox Pro. It supports an unlimited number of catalogue records in the website code (practical storage and bandwidth limits depend on the free host), search and genre filters, 40-second browser-limited previews, NGN prices, and WhatsApp order links to +2347061036475.

## Add a beat

1. Export a 40-second MP3 preview. Use a tagged/low-quality preview if you want to protect the full master.
2. Add the preview MP3 under `audio/`.
3. Add artwork under `covers/` (the default cover is used if omitted).
4. Add an entry to `products.json`:

```json
{
  "id": "late-night-afro",
  "title": "Late Night Afro",
  "genre": "Afrobeats",
  "bpm": 104,
  "price": 15000,
  "preview": "audio/late-night-afro-preview.mp3",
  "cover": "covers/late-night-afro.jpg",
  "description": "Warm late-night Afrobeats instrumental"
}
```

Use valid JSON: separate entries with commas. Prices are in Nigerian naira. The preview player stops at 40 seconds. This is a client-side limit, not DRM; only upload short preview files, never full masters, to the public website.

## Hosting

The project is plain HTML, CSS, JavaScript and static media; no build command or payment integration is needed. Connect this repository to a static host such as Cloudflare Pages, set the project root to `/`, and leave the build command blank. The host will publish the site on its free subdomain after deployment. Free-plan quotas can change, and there is no truly unlimited free file storage or bandwidth guarantee.

WhatsApp ordering is configured for +2347061036475. No payments are collected on this website.