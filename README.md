# N7 — Landing Page

A modern landing page built with **Next.js 16**, **React 19**, and **Tailwind CSS v4**.

## Tech Stack

- Next.js 16 (App Router)
- React 19
- Tailwind CSS v4
- TypeScript

## Local Setup

```bash
# 1. Clone the repo
git clone <repo-url>
cd n7

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

## Project Structure

```
app/          # Next.js App Router (layout, pages, globals.css)
components/
  sections/   # Page sections (Hero, Navbar, Footer, etc.)
  ui/         # Reusable UI components
public/       # Static assets (images, icons)
styles/       # Additional stylesheets
```
