# Call Management Dashboard — Next.js 14

Reference Next.js App Router source generated from your spec.

## Run locally

```bash
cd nextjs-app
npm install
npm run dev
```

Open http://localhost:3000 → redirects to `/dashboard`.

## Stack
- Next.js 14 (App Router) + TypeScript
- Tailwind CSS (Inter font, brand `#1a73e8`, navy `#0f1724`, canvas `#f5f7fa`)
- Recharts (line + bar)
- Lucide React (icons)
- 100% mock data — no backend

## Pages
- `/dashboard` — metric cards, 7-day line chart, recent calls, calls-by-agent bar, peak-hours heatmap
- `/campaigns` — campaign cards, status filter, 5-step Create Campaign wizard modal
- `/live-monitoring` — live stats bar, active calls table with ticking timers, Join Call → Human Connect panel (mute/whisper/end), 5s auto-refresh
- `/interaction-history` — searchable/filterable table, row → side drawer (timeline/notes/transcript/tags), CSV export

## Structure
```
app/
  layout.tsx          # sidebar + topbar shell
  page.tsx            # redirect → /dashboard
  dashboard/page.tsx
  campaigns/page.tsx
  live-monitoring/page.tsx
  interaction-history/page.tsx
  globals.css
components/
  Sidebar.tsx Topbar.tsx MetricCard.tsx
  CreateCampaignModal.tsx CallDetailsDrawer.tsx HumanConnectPanel.tsx
lib/
  mockData.ts
```

> Note: this folder will **not** run inside the Lovable preview (Lovable uses Vite). Download & run locally.
