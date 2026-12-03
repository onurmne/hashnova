# HASHNOVA

Scrypt cloud mining platform frontend — transparent contracts, USDT (TRC20) settlement, dual language (EN/TR).

## Stack

- React 19 + TypeScript + Vite
- Tailwind CSS 4
- React Router 7
- Supabase (auth/DB — configure via env)

## Package profit model

```
Daily Reward   = Price × (Daily Rate % / 100)
Total Rewards  = Daily Reward × Duration (days)
Total Payout   = Principal + Total Rewards   ← paid at contract end
ROI %          = (Total Rewards / Price) × 100
```

Principal and rewards are tracked separately during the contract. At the end the user receives both.

## Local development

```bash
cp .env.example .env
# fill VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY when ready

npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Vercel

1. Import this repo in Vercel
2. Framework preset: Vite
3. Add env vars: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`
4. Deploy

## Scripts

| Command        | Description              |
|----------------|--------------------------|
| `npm run dev`  | Dev server (port 3000)   |
| `npm run build`| Production build         |
| `npm run preview` | Preview production build |
| `npm run lint` | Typecheck (`tsc --noEmit`) |
