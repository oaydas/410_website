# ShiftLocal — Ann Arbor's Shift Marketplace

A local shift marketplace where Ann Arbor small businesses can post open shifts and local workers can claim them for hourly pay. Think Uber/DoorDash for temporary labor shifts.

Built for **ENTR 410** at the University of Michigan.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Pages

| Route                    | Description                          |
| ------------------------ | ------------------------------------ |
| `/`                      | Landing page                         |
| `/shifts`                | Browse open shifts (with filters)    |
| `/shifts/[id]`           | Shift detail with claim button       |
| `/worker/signup`         | Worker registration form             |
| `/worker/profile`        | Worker profile (mock: Jordan Rivera) |
| `/worker/dashboard`      | Worker dashboard with stats & shifts |
| `/business/signup`       | Business registration form           |
| `/business/profile`      | Business profile (mock: Zingerman's) |
| `/business/dashboard`    | Business dashboard with management   |
| `/business/post-shift`   | Post a new shift form                |

## Key Features

- **Browse & Claim Shifts** — Workers filter and claim shifts instantly
- **Trust & Safety** — Reliability scores, ratings, verification badges
- **Escrow Payments** — Payment held until shift completion confirmation
- **No-Show Penalties** — Workers penalized for no-shows (>3 = suspension)
- **Non-Payment Penalties** — Businesses penalized for non-payment (>2 = suspension)
- **Dispute Resolution** — Placeholder flow for resolving disagreements
- **Ratings & Reviews** — Two-way feedback after every shift
- **Mobile Responsive** — Works on all screen sizes

## Tech Stack

- **Next.js 16** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **Lucide React** (icons)
- Mock data (no database)

## Mock Data

All data is in `src/lib/mockData.ts` with realistic Ann Arbor businesses:

- Zingerman's Deli
- Literati Bookstore
- Blank Slate Creamery
- Bivouac
- Frita Batidos
