# Soundbox Pro beat store

Static storefront with search/filter, NGN prices, 40-second audio previews and WhatsApp ordering to +2347061036475. No payment gateway or backend is included.

## Add a beat
Upload a short MP3 preview into `audio/`, optional cover art into `covers/`, then add a record to `products.json`:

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

Prices are Nigerian naira. The player stops after 40 seconds; this is not DRM, so only upload preview clips, not full masters. Catalogue count is not hard-coded, but free hosting still has practical storage and bandwidth quotas.

## Hosting
Connect this GitHub repository to a static host (for example Vercel or Cloudflare Pages), use the repository root as the project root, and leave the build command blank. The host will provide a free subdomain subject to its current free-plan terms.