# Brushed by Imelda – design prototypes

Website prototypes for **Brushed by Imelda**, a freelance makeup artist, in one Vite + React app.

Live: https://toanthanhtu.github.io/brushed-by-imelda-prototype/?design=luxe
A top bar switches between them:

| | Design | Feel |
|---|---|---|
| A | Gallery Minimal | White, black type, cherry-red accent. Lets the photos lead. |
| B | Candy Pop | Pink, chunky type, outlines and tilted cards. Playful nail art. |
| C | Soft Luxe | Nude, rose and berry tones, serif type, vanity-mirror (arch) and compact-mirror (oval) photo frames, skin-tone swatches. **Chosen direction: full multi-page makeup artist site.** |

A and B are the earlier one-page concepts (made when the brief was a nail artist). Link to one with `?design=minimal` or `?design=candy`.

### Soft Luxe pages

| Page | Link | Sections |
|---|---|---|
| Home | `?design=luxe` | Split hero, statement, Bridal / Occasion / Editorial, the experience, every skin tone, meet the artist, recent work, testimonials, enquiry band |
| About | `?design=luxe&page=about` | Story, philosophy, studio & on location (kit hygiene), credentials |
| Services | `?design=luxe&page=services` | Bridal, occasion, editorial and lessons pricing, travel and early-start fees, booking policies |
| Portfolio | `?design=luxe&page=gallery` | Filterable portfolio (Bridal, Occasion, Editorial, Natural), Instagram band |
| Contact | `?design=luxe&page=contact` | Enquiry form (event date, ready-by time, location, party size), studio & travel details, how booking works, FAQ |

The Soft Luxe pages are design-only: the form does not send anywhere yet.

## Run it

```bash
npm install
npm run dev
```

## Where things live

- `src/shared/content.ts` – studio details (name, city, email, hours...). **Fill in the `[PLACEHOLDERS]` here once**; all three designs read from it.
- `src/shared/hooks.ts` – gallery filter and booking form state. The form is prototype-only: `onSubmit` just shows a thank-you. Post `values` to a form service or API there to receive real requests.
- `src/designs/<Name>/` – one component + CSS module per design.
- `src/designs/SoftLuxe/` – the full site: `content.ts` (brand, services and prices, portfolio, skin-tone swatches, FAQ, availability, policies), `parts.tsx` (header, footer, shared blocks), `pages/` (one file per page) and `SoftLuxe.module.css`.
- `src/App.tsx` – the design switcher.

## Photos

Gallery tiles are coloured placeholders. Add images under `public/gallery/` and set `image: 'gallery/your-photo.jpg'` on items in `content.ts` (for Soft Luxe: `works` in `src/designs/SoftLuxe/content.ts`).

## Deploy

`.github/workflows/deploy.yml` builds and publishes to GitHub Pages on every push to `main`.
Enable it once in the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
