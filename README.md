# NeilKart website (React + Vite)

```bash
npm install
npm run dev      # local dev server
npm run build    # production build into dist/
```

## Structure

```
src/
  App.jsx                      Page composition
  data/content.js              ALL editable content: brand, phone/email, stages, certs, products, footer
  hooks/                       useTheme, useScrolled, useReveal, useCountTo
  styles/global.css            Design tokens (CSS variables), light + dark theme, all component styles
  assets/                      logo.png, atis-30.jpg (product photo), wqa-seal.png
  components/
    ui/                        Button, Card (reveal on scroll), SectionHeader, GradientText, Tags, ThemeToggle, icons
    effects/                   Bubbles, Wave, TdsCounter
    layout/                    Navbar, Footer
    sections/                  Hero, PurifierAnimation, Certifications, UspShowcase, UspVisuals,  PurificationProcess,
                               ProductSection, DomesticUnits,
                               CommercialUnits, CallToAction
```

## Common edits

- **Phone, email, address, tagline:** `src/data/content.js` (`BRAND`).
- **7 stage names, descriptions, TDS values, water colours:** `STAGES`.
- **Products:** `src/data/products.js` (see Products below). `ProductCard.jsx`, `UnitIllustrations.jsx`, `ui/Card.jsx` and `ui/Tags.jsx` held the old placeholder cards and are no longer used.
- **Certification logos:** edit `CertSeal.jsx`, or drop official logo files in `assets/` and use `<img>` like the WQA seal.
- **Colours:** CSS variables at the top of `global.css` (`--navy`, `--bl`, `--sky`, ...). Dark theme overrides are under `html[data-theme=dark]`.
- **Theme:** defaults to light, saved in `localStorage` (`nk-theme`).

## Updated in this version

- **Logo:** `src/assets/logo.png` is your new white/blue logo (transparent). The navbar is a dark glass pill so it always reads clearly; the footer is dark too.
- **Certifications:** the five marks are white-on-transparent PNGs in `src/assets/marks/`, extracted from the catalogue artwork and coloured with CSS masks. They are listed in `CERT_LOGOS` in `data/content.js`.
- **"Why us" section:** `components/sections/UspShowcase.jsx` with one animated visual per feature in `UspVisuals.jsx`. Edit the feature text in `USPS` (`data/content.js`).
- **Contact details** (phone, email, website, address) now match your box artwork.

## Clients marquee

- `components/sections/Clients.jsx` uses the reusable `components/ui/Marquee.jsx` (two rows, opposite directions, pauses on hover).
- Client names are dummy data in `CLIENTS` (`data/content.js`). To use a real logo, import the image and add `logo: myLogo` to that client.

## Catalogue modal, callback modal and contact page

- **Download Catalogue** (`components/ui/CatalogueModal.jsx`): options live in `CATALOGUES` (`data/content.js`). The PDFs are `src/assets/catalogue-commercial.pdf` and `src/assets/catalogue-domestic.pdf`.
- **Contact page**: `pages/ContactPage.jsx`, served at `/contact` with `react-router-dom`. When hosting, send all paths to `index.html` so `/contact` works on refresh.
- The contact form posts to `/api/lead` through `services/sendLead.js` (source `contact`).
- **Request Callback modal** (`components/ui/CallbackModal.jsx`): posts to `/api/lead` with source `callback`.
- **About page**: `pages/AboutPage.jsx` at `/about`. Text is in `ABOUT_STATS`, `ABOUT_REASONS` and `ABOUT_STEPS` (`data/content.js`).

## Products
- All models, prices and specifications live in `src/data/products.js`; photos are in `src/assets/products/`.
- `/products` lists both ranges; `/products/<id>` is the detail page with gallery and enquiry form.
- The product enquiry form posts to `/api/lead` with source `enquiry` and includes the product name and model.

## Homepage video
- "See how it works" opens `components/ui/VideoModal.jsx`. Set `PROMO_VIDEO` in `data/content.js` to a YouTube embed link or an imported .mp4 to replace the "coming soon" panel.

## Service, privacy and terms
- `/service` is `pages/ServicePage.jsx`; its warranty table is built from `data/products.js`.
- `/privacy` and `/terms` share `pages/LegalPage.jsx`; the text is in `data/legal.js` (draft, to be reviewed).


## Form emails (Resend)
All four forms (Request Callback, Contact page, Product enquiry, Catalogue download) call `services/sendLead.js`, which posts to `/api/lead`.
- `api/lead.js` is the Vercel function; `server/lead.js` validates the data, builds the email and calls Resend. The Resend key stays on the server.
- Each email shows its **source** (which form), the **page** it came from, the **received time in IST**, the customer details and the message. Reply goes straight to the customer.
- Set these in Vercel (Settings > Environment Variables) and, for local use, in `.env.local` (see `.env.example`): `RESEND_API_KEY`, `LEAD_TO_EMAIL` (default neilkart25@gmail.com), `RESEND_FROM`.
- `npm run dev` serves `/api/lead` through a small Vite plugin. Without `RESEND_API_KEY` it prints the email in the terminal instead of sending it.
- A failed email never blocks the catalogue PDF download; the other forms show an error so the visitor can retry or call.
- `vercel.json` sends every non-API path to `index.html` so deep links such as `/products/atis-60-uv-uf` work.
