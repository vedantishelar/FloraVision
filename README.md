# 🌿 FloraVision — Premium Plants Website

A frontend project I built as part of my college assignment. The goal was to take a Figma design and turn it into a fully working, responsive website using **Next.js** and **TypeScript**. Honestly, it was a fun one to work on — plants + dark green aesthetic is a solid combo.

---

## What is this?

FloraVision is a plant e-commerce landing page. It's not a full-stack app or anything — it's purely frontend. But it's got all the sections you'd expect from a real product page: a hero, trending products, top sellers, customer reviews, a slider section, and a footer.

The design was given to us as a Figma prototype, and the job was to make the actual website look as close to it as possible.

---

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion** — for animations and the slider
- **Lucide React** — for icons
- **Google Fonts** — DM Sans, Playfair Display, Nunito, Caveat

---

## Folder Structure

```
floravision/
├── public/
│   ├── Aglaonema plant.png
│   ├── Agave Plant.png
│   ├── Cactus.png
│   ├── FloraVision.png
│   ├── Main.jpg
│   ├── Plantain Lilies.png
│   ├── Sansevieria Plant.png
│   ├── Swiss cheese plant.png
│   └── Trendy plant 2.png
│
└── src/
    ├── app/
    │   ├── globals.css
    │   ├── layout.tsx
    │   └── page.tsx
    │
    └── components/
        ├── data/
        │   └── plants.ts
        ├── Navbar.tsx
        ├── HeroSection.tsx
        ├── TrendyPlants.tsx
        ├── TopSellingPlants.tsx
        ├── CustomerReviews.tsx
        ├── BestO2.tsx
        └── Footer.tsx
```

---

## Sections Breakdown

### Navbar
Fixed at the top, blurred glass background. Has the logo, nav links, search, cart, and a hamburger menu. On mobile, the links drop down in a clean animated menu.

### Hero Section
Full viewport height with a background image, a heavy overlay gradient, and a floating right-side card showing a featured plant. Has a review badge, Buy Now button, and a Live Demo button.

### Trendy Plants
Two large cards with plant images that overflow out of the card (that was a fun CSS challenge). Each card alternates the image left/right layout.

### Top Selling Plants
A 3-column grid of plant cards. Each card has the plant image floating above the card boundary, with the name, description, price, and an add-to-cart button.

### Customer Reviews
Three review cards with avatar initials, name, star rating, and review text. Clean and simple.

### Best O2
A full-width slider card with a large plant image on the left and text + navigation controls on the right. Has dot indicators at the bottom and prev/next arrow buttons.

### Footer
Three-column layout: branding + tagline on the left, quick links in the middle, and a newsletter subscribe input on the right. Social links and copyright sit at the very bottom.

---

## How to Run It

```bash
# Clone the repo
git clone https://github.com/your-username/floravision.git

# Go into the project
cd floravision

# Install dependencies
npm install

# Start the dev server
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) and you're good to go.

---

## Responsive Design

The site works on mobile, tablet, and desktop. Main breakpoint is at `768px`:

- Navbar collapses into a hamburger menu on mobile
- Hero section hides the right panel card on mobile (it's a design choice — the left content is enough)
- Trendy Plants cards stack vertically on mobile
- Top Selling Plants and Customer Reviews grids go from 3-col to 1-col using `auto-fill, minmax(280px, 1fr)`
- Best O2 slider stacks image on top and text below on mobile
- Footer columns stack on mobile

---

## Data

All plant data lives in `src/components/data/plants.ts`. It exports:

- `topSellingPlants` — 6 plants shown in the grid
- `customerReviews` — 3 customer reviews
- `o2Plants` — 4 slides for the Best O2 slider
- `trendyItems` — hardcoded inside `TrendyPlants.tsx` directly

Types are also exported from the same file (`Plant`, `Review`) so everything stays typed.

---

## Notes

- No real backend — all data is static and lives in the `plants.ts` file
- No actual cart functionality — the cart button and count are just UI
- The plant images have black backgrounds in the source files, but they blend naturally with the dark green theme so it works out
- Framer Motion handles all the scroll animations and the slider transitions

---

## Screenshots

> *(Add screenshots here once deployed or screenshotted locally)*

---

## Assignment Context

This was a frontend assignment where the task was to replicate a given Figma design as accurately as possible. The focus was on layout accuracy, responsiveness, and clean component structure — not on backend or actual e-commerce functionality.

---

Made with way too many cups of chai ☕ and a lot of pixel pushing.