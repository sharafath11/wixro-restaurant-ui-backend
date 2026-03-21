# Qitchen

A responsive restaurant website built with Next.js, React, Tailwind CSS v4, and Framer Motion.

This project presents a premium sushi brand experience with a cinematic landing page, menu browsing, reservation form, blog pages, about section, and contact page.

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS v4
- Framer Motion
- `next/image` and `next/font`

## Features

- Responsive layouts across homepage and inner pages
- App Router based Next.js structure
- Animated hero and navigation interactions
- Menu page driven by local data
- Blog listing page with dynamic blog detail routes
- Reservation and contact page layouts
- Reusable UI components for navigation, ornaments, cards, and footer meta

## Pages

- `/` - home landing page
- `/menu` - sushi menu categories and items
- `/about` - brand story and visual showcase
- `/reservation` - reservation form UI
- `/contact` - opening hours, gallery, map, and contact info
- `/blog` - blog listing
- `/blog/[slug]` - blog detail page

## Project Structure

```text
client/
├── app/
│   ├── about/
│   ├── blog/
│   │   └── [slug]/
│   ├── components/
│   ├── contact/
│   ├── data/
│   ├── menu/
│   ├── reservation/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── public/
│   └── images/
├── next.config.ts
├── package.json
└── README.md
```

## Key Folders

### `app/components`

Reusable UI building blocks such as:

- `Navbar.tsx`
- `Sidebar.tsx`
- `Hero.tsx`
- `CardItem.tsx`
- `FooterMeta.tsx`
- `Ornament.tsx`

### `app/data`

Static content used to render pages:

- `menuData.ts`
- `blogData.ts`
- `sideCardsData.ts`

### `public/images`

Contains the local image assets used by the home page, menu, blog, about, contact, and reservation pages.

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available Scripts

```bash
npm run dev
```

Starts the local development server.

```bash
npm run build
```

Builds the app for production.

```bash
npm run start
```

Starts the production server after building.

```bash
npm run lint
```

Runs ESLint checks.

## Styling

- Tailwind CSS v4 is configured through `globals.css`
- Google fonts are loaded in `app/layout.tsx`
- The visual direction uses a dark luxury theme with serif display typography and soft gold text accents

## Animation

Framer Motion is used for lightweight UI motion such as:

- navbar entrance
- hero entrance
- hover feedback on cards
- page-level motion on the menu screen

## Content Model

The site currently uses local static data instead of a CMS or backend.

- Menu items are stored in `app/data/menuData.ts`
- Blog list and blog detail content are stored in `app/data/blogData.ts`
- Home side cards are stored in `app/data/sideCardsData.ts`

## Notes

- The reservation page currently provides a UI form only. It is not connected to a backend or email service yet.
- Blog detail pages are statically generated from local blog data.
- There is a side-card link in `app/data/sideCardsData.ts` pointing to `/ourrestorunt`, but that route does not currently exist.


## Linting Status

The project passes:

```bash
npm run lint
```

## License

This project is currently unlicensed unless your team defines one separately.
