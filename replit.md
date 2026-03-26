# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Contains a full-stack Deriv affiliate trading site called **BinaryTool**.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)
- **Frontend**: React + Vite, Tailwind CSS, shadcn/ui, Recharts, Framer Motion

## Structure

```text
artifacts-monorepo/
├── artifacts/
│   ├── api-server/         # Express API server
│   └── deriv-affiliate/    # BinaryTool React frontend (at /)
├── lib/
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
├── scripts/
├── pnpm-workspace.yaml
├── tsconfig.base.json
├── tsconfig.json
└── package.json
```

## BinaryTool - Deriv Affiliate Trading Site

### Features

- **Home page** – Hero landing with "Connect Deriv Account" (OAuth login) and "Explore Free Bots" CTAs
- **Dashboard** – Stats (total trades, win rate, profit/loss, payouts), equity curve chart, trade history table with tabs
- **Trading** – Embedded Deriv trade.deriv.com widget via iframe
- **Charts** – Embedded Deriv charts.deriv.com widget via iframe
- **Analysis Tools** – Real-time trade signals fetched from the backend, shows direction (CALL/PUT), strength, confidence %
- **Free Bots** – Lists built-in bots (Lamport, Speed Bot, Flipper, Accumulator, Ultimate 2026). Run button to start bots. Upload custom scripts.
- **Bot Builder** – Placeholder for visual bot builder
- **Affiliates** – Shows affiliate link, referral tracking, commission data
- **Bottom bar** – RUN BOT button, bot status indicator, clock, settings

### Auth Flow

- Login/Sign Up → Deriv OAuth at `https://oauth.deriv.com/oauth2/authorize?app_id=36544&l=EN&brand=deriv`
- Deriv redirects back to `/api/auth/callback?token1=...&acct1=...`
- Sessions stored server-side via express-session
- No passwords stored — all auth via Deriv OAuth

### API Endpoints

| Endpoint | Description |
|---|---|
| `GET /api/auth/session` | Get current session |
| `GET /api/auth/callback` | Deriv OAuth callback |
| `POST /api/auth/logout` | Logout |
| `GET /api/bots` | List all bots (builtin + uploaded) |
| `POST /api/bots/run` | Run a bot strategy |
| `POST /api/bots/upload` | Upload custom bot script |
| `GET /api/trading/signals` | Get live trade signals |
| `GET /api/trading/markets` | Get available markets |
| `GET /api/dashboard/stats` | Get user stats |
| `GET /api/dashboard/history` | Get trade history |
| `GET /api/affiliate/referrals` | Get referral/commission data |

### Database Schema

- `users` – Deriv user profiles + affiliate tokens
- `bots` – User-uploaded bot scripts
- `sessions` – Express sessions
- `trades` – Trade history records

## TypeScript & Composite Projects

Every package extends `tsconfig.base.json` which sets `composite: true`. The root `tsconfig.json` lists all lib packages as project references.

## Root Scripts

- `pnpm run build` — runs `typecheck` first, then recursively runs `build` in all packages
- `pnpm run typecheck` — runs `tsc --build --emitDeclarationOnly`

## Codegen

Run: `pnpm --filter @workspace/api-spec run codegen`
