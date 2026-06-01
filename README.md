# Beyond D' Crust Baguio City — Landing Page

Official landing page for **Beyond D' Crust Baguio City**, a franchise branch of Beyond The Crust Taytay Main Branch. Built with Next.js 14, TypeScript, and Tailwind CSS. Deployable on Vercel.

**Live Facebook Page:** [Beyond The Crust Baguio City](https://web.facebook.com/p/Beyond-The-Crust-Baguio-City-61577438518701/)

---

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Deployment:** Vercel

---

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for Production

```bash
npm run build
```

### 4. Preview Production Build Locally

```bash
npm run start
```

---

## Deploy to Vercel

### Option A — Vercel Dashboard (Recommended)

1. Push this repository to GitHub (see section below if not done yet).
2. Go to [vercel.com](https://vercel.com) and sign in.
3. Click **"Add New Project"**.
4. Import your GitHub repository (`Crust-hp`).
5. Vercel auto-detects Next.js — no configuration needed.
6. Click **"Deploy"**.
7. Your site will be live at `https://your-project-name.vercel.app`.

### Option B — Vercel CLI

```bash
# Install Vercel CLI globally
npm i -g vercel

# From the project root, run:
vercel

# Follow the prompts to link to your account and project.
# For production deployment:
vercel --prod
```

---

## Push to GitHub

If this repo isn't connected to GitHub yet:

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Initial commit
git commit -m "feat: Beyond D' Crust Baguio City landing page initial implementation"

# Add your GitHub remote (replace with your actual repo URL)
git remote add origin https://github.com/tttkadoya1029-blip/Crust-hp.git

# Push
git push -u origin main
```

---

## Project Structure

```
src/
├── app/
│   ├── layout.tsx       # Root layout with SEO metadata
│   ├── page.tsx         # Main page (composes all sections)
│   └── globals.css      # Global styles + Tailwind directives
├── components/
│   ├── Navbar.tsx        # Sticky responsive navigation
│   ├── HeroSection.tsx   # Full-screen hero with CTAs
│   ├── AboutSection.tsx  # Brand story and highlights
│   ├── MenuSection.tsx   # Featured menu with real prices
│   ├── GallerySection.tsx# Photo grid with lightbox
│   ├── WhySection.tsx    # Why customers love it
│   ├── LocationSection.tsx # Address, map, contact
│   ├── CTASection.tsx    # Final call-to-action
│   └── Footer.tsx        # Footer with links
└── types/
    └── globals.d.ts      # CSS module type declarations

public/
└── images/              # All optimized food & store photos
```

---

## Pages / Sections

| Section | Description |
|---|---|
| Hero | Storefront photo, headline, CTA buttons |
| About | Brand story, store highlights, photo collage |
| Menu | Pizza Burger, Regular Pizza, Tummy Yummy Meals, sides |
| Gallery | Interactive photo grid with lightbox |
| Why Us | 6 reasons to visit |
| Location | Address (237 Ave by GAV Bldg.), map embed, Facebook link |
| CTA | Final conversion section |
| Footer | Links, address, branding |

---

## Store Info

- **Address:** 237 Avenue by GAV Bldg., Ground Level, Upper Bonifacio, Baguio City (near Gate 4 of SLU)
- **Facebook:** [Beyond The Crust Baguio City](https://web.facebook.com/p/Beyond-The-Crust-Baguio-City-61577438518701/)
