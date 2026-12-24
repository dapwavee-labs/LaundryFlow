# LaundryFlow — Dual-Product Source Code Workspace

**LaundryFlow** is the source code product name developed by **DapWave** and distributed through **DapCode**.  
The customer-facing website built inside this repository uses **DapLaundry** as a replaceable **demo buyer brand** — it is **not** a SaaS promotional website.

## Two Independent Deliverables

| Output | Target Marketplace | Language | Folder | Backend Required |
| --- | --- | --- | --- | --- |
| **Output A: Fullstack Edition** (`LaundryFlow-Fullstack.zip`) | BeliSC & DapCode | Bahasa Indonesia | `apps/fullstack/` | Supabase (Auth + PostgreSQL) |
| **Output B: UI Template Edition** (`LaundryFlow-UI-Template.zip`) | 21st.dev (International) | English | `apps/ui-preview/` | None (100% standalone UI + mock data) |

## Repository Structure

```text
LaundryFlow/
├── .devcontainer/          # GitHub Codespaces config (Node 20 + auto npm install + ports 5173/5174)
├── .github/workflows/      # CI typecheck & build for both apps
├── apps/
│   ├── ui-preview/         # Output B: English UI template (no backend deps)
│   └── fullstack/          # Output A: Indonesian fullstack web app (Supabase ready)
├── packages/
│   ├── design-tokens/      # Shared CSS variables, colors, typography, motion curves
│   ├── shared-types/       # Shared TypeScript interfaces
│   └── ui/                 # Reusable presentational React components (zero Supabase deps)
├── supabase/
│   └── migrations/         # PostgreSQL schema, RLS policies & privacy-safe tracking RPC
├── docs/
│   ├── ui-template/        # UI Edition documentation
│   └── fullstack/          # Fullstack Edition & Supabase setup documentation
└── scripts/
    ├── package-ui.mjs      # Exports standalone UI edition folder/zip
    └── package-fullstack.mjs # Exports standalone Fullstack edition folder/zip
```

## Quick Start in GitHub Codespaces (Recommended)

1. Push this repository to `https://github.com/dapwavee-labs/LaundryFlow`.
2. Open the repository on GitHub → click **Code** → **Codespaces** → **Create codespace on main**.
3. Wait for `npm install` to complete automatically.
4. Run either preview from the Codespaces terminal:

```bash
# Preview UI Template Edition (English, port 5173)
npm run dev:ui

# Preview Fullstack Public Website (Indonesian, port 5174)
npm run dev:fullstack
```

Codespaces automatically forwards ports `5173` and `5174` so you can preview both desktop and mobile layouts right in the browser.

## Rebranding (DapLaundry → Buyer Business)

- **UI Template Edition:** edit `apps/ui-preview/src/config/business.ts`
- **Fullstack Edition:** edit `apps/fullstack/src/config/business.ts` (and once Phase 4 `/admin` is enabled, update directly from Admin Settings)

## Packaging Standalone Deliverables

```bash
npm run package:ui
npm run package:fullstack
```

Output bundles are generated inside `release/` (ignored by Git).
