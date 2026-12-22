# InvestoXpert Homepage

Next.js (App Router) + TypeScript implementation of the InvestoXpert homepage design.

## Setup
Requires Node.js 20.9+.

    npm install
    npm run dev                  # http://localhost:3000
    npm run build && npm start   # production
    npm run typecheck

## Structure
    src/app/          layout, page (Server Component), global styles
    src/components/   one folder per section (component + CSS Module)
    src/components/ui shared pieces: Icon, SectionHeading, ArticleCard
    src/data/         page content (content.ts)
    src/types/        shared search types
    public/images/    image assets

## Approach
- **Server Components by default.** Client Components are used only for interaction: search tabs, project filters, carousels and testimonials.
- **SSR.** `page.tsx` reads `searchParams`, so the route is rendered on each request. Query values are validated on the server.
- **No-JS friendly.** Search is a native GET form and the FAQ uses `<details>`.
- **Content separated from markup.** All copy lives in `src/data/content.ts`; repeated cards are reusable components.
- **Responsive.** Fluid grids from 320px up, aligned to the 1440px design on desktop.
- **Styling.** CSS Modules and a few global utilities. Fonts are self-hosted Poppins.

## Assumptions and placeholders
- Built from screenshots, so sizes, colours and fonts are matched by eye.
- Images were cropped from the screenshots. Replace them with Figma exports.
- Tablet and mobile layouts are adapted from the desktop design.
- Small text was transcribed from a downscaled image: verify office addresses and investment scores.
- Design typos corrected: Residential, Possession, "Click here", "Journey starts here", InvestoXpert.
- "Increment Score" (as it appears in the design) is written as "Investment Score".
- The second footer "Contact Us" column is titled "Quick Links".
- FAQ answers, project filter tags and the "Commercial" option are placeholders.
- No video files or listings API: play buttons and search are visual only.
- Carousels rotate items when all of them already fit on screen.
