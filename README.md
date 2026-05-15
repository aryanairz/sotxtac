# South Texas Tactical

Marketing website for South Texas Tactical, a firearms shop in McAllen, TX.

- **Stack:** Next.js 14 (App Router), TypeScript, Tailwind CSS
- **Hosting target:** Vercel
- **Pages:** Home (`/`), About (`/about`), Contact (`/contact`)
- **No backend.** Contact form is a visual placeholder — see TODO list below.

## Getting Started

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Available Scripts

- `npm run dev` — start the dev server
- `npm run build` — production build
- `npm run start` — run the production build
- `npm run typecheck` — run TypeScript without emitting
- `npm run lint` — run Next.js' built-in linter (requires `npm install` first)

## Deploying to Vercel

1. Push this folder to a GitHub repo.
2. In Vercel, click **Add New → Project** and import the repo.
3. Framework preset: **Next.js** (auto-detected).
4. No environment variables are required.
5. Deploy.

The custom domain (e.g. `sotxtac.com`) can be attached under
**Project → Settings → Domains** once Luis provides the registrar info.

## Project Structure

```
app/
  layout.tsx          # Root layout, fonts, AgeGate + Header + Footer wiring
  page.tsx            # Home page
  about/page.tsx      # About page
  contact/page.tsx    # Contact page
  globals.css         # Tailwind base + small reusable component classes
components/
  AgeGate.tsx         # Age verification modal (sessionStorage gate)
  Header.tsx          # Sticky transparent → solid header, mobile hamburger
  Footer.tsx          # Footer with legal disclaimer (shown on every page)
  PageHero.tsx        # Shared interior-page hero
  ContactForm.tsx     # Visual-only contact form
  sections/           # Home page sections
lib/
  site.ts             # Phone, email, address, hours, social links
public/
  logo-white.png      # Primary logo
  logo-black.png      # Dark-background variant
```

Edit `lib/site.ts` to change phone / email / address / hours in one place.

## Client TODO Checklist

These are the items Luis needs to fill in or confirm before launch.
Each item is also flagged in the code with a `TODO` comment.

### Content
- [ ] **Hero image** — replace the Unsplash placeholder in `components/sections/Hero.tsx` with a real shop / firearm photo.
- [ ] **About section image** — replace the placeholder in `components/sections/About.tsx`.
- [ ] **About page image** — replace the placeholder in `app/about/page.tsx`.
- [ ] **Owner photo** — add a photo of Luis Morales to `public/` and wire it into `app/about/page.tsx`.
- [ ] **Owner bio** — confirm or rewrite the bio paragraph in `app/about/page.tsx`.
- [ ] **About copy** — confirm or rewrite the longer story paragraphs.
- [ ] **Services list** — confirm the four services are correct (Firearm Sales, FFL Transfers, LTC Classes, Gunsmithing). Adjust `components/sections/Services.tsx` if needed.
- [ ] **Brand list** — confirm the brand names in `components/sections/Brands.tsx`. Remove any not actually carried.
- [ ] **Business hours** — confirm placeholder hours (`Mon–Sat 10–5`, `Sun closed`) in `lib/site.ts`.

### Functionality
- [ ] **Contact form delivery** — the form does not currently send anywhere. Wire it to a service such as [Formspree](https://formspree.io/) or [Resend](https://resend.com/). See `components/ContactForm.tsx` — the `TODO` comment marks the spot.
- [ ] **Analytics** — optional. Add Vercel Analytics or Google Analytics if desired.
- [ ] **Favicon / app icon** — add `app/icon.png` (any square logo crop will work).

### Compliance / Legal
- [ ] Confirm the footer disclaimer language is acceptable.
- [ ] Confirm the age-gate copy and behavior (currently: "No" redirects to google.com, "Yes" stores consent in sessionStorage so it doesn't re-ask within the same session, but re-prompts on a new tab/browser).

## Design Notes

- **Palette:** pure black `#000000` hero/footer, charcoal `#0a0a0a` sections, red accent `#DC2626`, light-gray secondary text `#A0A0A0`.
- **Fonts:** Oswald (display, all-caps) and Inter (body), loaded via `next/font/google`.
- **No gradients on text or buttons.** No rounded-full. Corners stay sharp (max `rounded-sm`).
- **Icons:** Lucide React only. No emoji.
- **Imagery:** all images use `next/image` with `loading="lazy"` below the fold.
