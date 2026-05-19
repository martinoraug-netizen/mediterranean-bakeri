# Mediterranean Bakeri — Nettside

Moderne, premium nettside for **Mediterranean Bakeri** i Sarpsborg.
Bygget med **Next.js 14 (App Router) + Tailwind CSS + Framer Motion**.

## Designsystem
- Fargepalett: krem, sand, terracotta, oliven, mørk kakao
- Typografi: Inter (UI) + Fraunces (display)
- Avrundede hjørner, myke skygger, varm grain-tekstur
- Lys + mørk modus (system / toggle), respekterer `prefers-reduced-motion`

## Sider
- `/` — Hjem (hero, populære produkter, nybakt i dag, historie, anmeldelser, Instagram, kart)
- `/meny` — Filtrerbar meny med kategorier
- `/om-oss` — Historie, verdier, tidslinje
- `/catering` — Pakker, anledninger, prosess
- `/kontakt` — Skjema, åpningstider, Google Maps

## Funksjoner
- Sticky/transparent navbar med scroll-effekt
- Animert mobilmeny
- Smooth scrolling
- Animerte kort & seksjoner (Framer Motion, in-view)
- Mørk modus med `next-themes`
- SEO: metadata, Open Graph, sitemap, robots, JSON-LD (Bakery)
- Tilgjengelig: skip-link, fokus-styling, aria-labels
- Tilpasset 404 og loading-skjerm

## Kom i gang

```bash
# 1) Installer avhengigheter
npm install
# eller pnpm install / yarn install

# 2) Start dev-server
npm run dev

# 3) Bygg produksjonsbundle
npm run build && npm start
```

Åpne http://localhost:3000

## Tilpasning

- Bakeri-info: `lib/site.ts`
- Produkter & kategorier: `lib/products.ts`
- Kundeanmeldelser: `lib/reviews.ts`
- Farger: `tailwind.config.ts` (paletter + temaer)

## Kontaktskjema

`app/kontakt/contact-form.tsx` simulerer innsending — koble den til
ønsket backend (Resend, Formspree, egen API-route under `app/api/contact`).

## Bilder

Bruker Unsplash via `next/image` (whitelisted i `next.config.mjs`).
Erstatt med egne produktfoto før lansering.

---

Bakt med kjærlighet i Sarpsborg.
