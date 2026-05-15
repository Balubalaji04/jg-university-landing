# JG University Landing Page

A modern, single-page marketing site for **JG University** — a new-age, tech-driven university in Ahmedabad. Built with Next.js and Tailwind CSS, it highlights programmes, strengths, testimonials, and admissions CTAs with smooth scroll navigation and scroll-reveal animations.

## Features

- **Hero** — Admissions banner, legacy stats, and primary CTAs
- **Marquee** — Scrolling highlight strip
- **About** — University overview and value proposition
- **Programs** — Filterable UG / PG / PhD programme cards (data-driven)
- **Strengths** — Key differentiators
- **Testimonials** — Student and alumni quotes
- **CTA** — Admissions call-to-action
- **Contact** — Inquiry / contact section
- **Footer** — Links and site information
- **Responsive layout** — Mobile-first grid and typography
- **Scroll reveal** — Intersection Observer–based section animations via `useScrollReveal`

## Tech Stack

| Layer        | Technology                          |
| ------------ | ----------------------------------- |
| Framework    | [Next.js](https://nextjs.org/) 16   |
| UI           | [React](https://react.dev/) 19      |
| Styling      | [Tailwind CSS](https://tailwindcss.com/) v4 |
| Fonts        | Playfair Display, DM Sans (Google Fonts) |
| Tooling      | ESLint, PostCSS                     |

## Project Structure

```
jg-university-landing/
├── app/
│   ├── globals.css      # Theme tokens, animations, base styles
│   ├── layout.js        # Root layout, fonts, metadata
│   └── page.js          # Home page composition
├── components/          # Section components (Navbar, Hero, etc.)
├── data/
│   └── programs.js      # Programme catalogue for Programs section
├── hooks/
│   └── useScrollReveal.js
├── public/              # Static assets
└── package.json
```

Path aliases use `@/*` (see `jsconfig.json`), e.g. `@/components/Navbar`.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18.18 or later (recommended for Next.js 16)
- npm, yarn, or pnpm

### Install

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The page hot-reloads as you edit files.

### Production Build

```bash
npm run build
npm start
```

### Lint

```bash
npm run lint
```

## Customization

- **Programmes** — Edit `data/programs.js` to add, remove, or update cards (category: `ug`, `pg`, or `phd`).
- **Copy & sections** — Update the relevant file under `components/`.
- **Branding** — Adjust colors and fonts in `app/globals.css` (`@theme` block) and `app/layout.js`.
- **SEO** — Change `title` and `description` in `app/layout.js` `metadata`.

## Deployment

This is a standard Next.js app. Deploy to [Vercel](https://vercel.com/), Netlify, or any platform that supports Next.js:

1. Push the repo to GitHub (or your Git host).
2. Import the project in your host’s dashboard.
3. Use the default build command (`npm run build`) and output settings for Next.js.

No environment variables are required for the static marketing content in the current setup.

## License

Private project (`"private": true` in `package.json`). All rights reserved unless otherwise specified by the project owner.
