# Modern Web Portfolio — Next.js + TypeScript + Tailwind CSS

![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)

A high-conversion, responsive commercial showcase web application built with **Next.js App Router**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **shadcn/ui** primitives. Demonstrated through the fictional automotive detailing brand *Studio Black Auto Detail*.

---

## Key Features

- **Interactive Before/After Image Comparator:** Drag-and-slide comparison module showcasing visual transformations (`components/before-after.tsx`).
- **Guided Service Finder Wizard:** Multi-step interactive recommender (`components/service-finder.tsx`) that matches vehicle type, condition, and goal to tailored service recommendations.
- **Demo-Safe Contextual Contact Flow:** Generates structured WhatsApp inquiry messages with a built-in preview dialog in demo mode (`NEXT_PUBLIC_DEMO_MODE=true`), preventing accidental leaks of private phone numbers.
- **Light & Dark Theme Support:** Custom design tokens (`oklch` color palette) with smooth theme toggling (`components/theme-toggle.tsx`).
- **Performance & Accessibility:** Responsive WebP imagery, scroll-reveal animations (`components/reveal.tsx`), parallax effects, and mobile navigation drawer.

## Architecture & Directory Layout

```text
modern-web-portfolio-nextjs/
├── app/
│   ├── globals.css          # Tailwind v4 design tokens & theme variables
│   ├── icon.svg             # App icon
│   ├── layout.tsx           # Root layout, typography & metadata
│   └── page.tsx             # Landing page composition
├── components/
│   ├── before-after*.tsx    # Interactive before/after slider
│   ├── service-finder.tsx   # Multi-step guided service recommender
│   ├── gallery.tsx          # Responsive masonry/grid showcase
│   ├── theme-toggle.tsx     # Light/dark theme switcher
│   ├── whatsapp-*.tsx       # Demo preview modal & contextual links
│   └── ui/                  # Reusable UI primitives
├── lib/
│   ├── config.ts            # Single-file brand & env configuration
│   ├── site.ts              # Structured catalog, FAQ, comparisons & copy
│   ├── whatsapp.ts          # Message builders & URL validation
│   └── utils.ts             # Tailwind class merge helper
└── public/
    └── images/              # Optimized WebP & PNG showcase assets
```

## Tech Stack

- **Framework:** Next.js 16 (App Router) & React 19
- **Language:** TypeScript 5.7 (strict mode)
- **Styling:** Tailwind CSS v4 + `tw-animate-css` + `class-variance-authority`
- **UI Primitives & Icons:** `@base-ui/react`, `shadcn`, `lucide-react`

## Getting Started

```bash
git clone https://github.com/RaphaellDev/modern-web-portfolio-nextjs.git
cd modern-web-portfolio-nextjs

npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm run start
```

## Author

**Raphaell Morais** — IT Support, Python Automation & Web Developer  
GitHub: [@RaphaellDev](https://github.com/RaphaellDev)
