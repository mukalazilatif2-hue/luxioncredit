# CapitalEdge Finance — Next.js Setup

## Quick Start

```bash
npx create-next-app@latest capitaledge --typescript --tailwind --app
cd capitaledge
```

## File Placement

| File | Destination |
|------|-------------|
| `page.tsx` | `app/page.tsx` |
| `layout.tsx` | `app/layout.tsx` |

## tailwind.config.ts

Make sure your `tailwind.config.ts` includes:

```ts
content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"]
```

## Run

```bash
npm run dev
```

Visit http://localhost:3000

## Images Used (Unsplash — Free)
All images are loaded directly from Unsplash CDN.
For production, download and host locally via `/public/images/`.

## Fonts
DM Sans is loaded via Google Fonts in `layout.tsx`.
No extra npm packages needed.
