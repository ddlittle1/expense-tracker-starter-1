# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — start the Vite dev server at http://localhost:5173
- `npm run build` — production build to `dist/`
- `npm run preview` — serve the built `dist/` locally
- `npm run lint` — run ESLint across the repo

No test framework is configured.

## Architecture

Single-page React 19 app scaffolded with Vite. The entire application lives in **`src/App.jsx`** — one function component holding all state via `useState`:

- `transactions` — seeded with a hardcoded array; new entries are appended in-memory only (no persistence, no backend)
- Form-input state (`description`, `amount`, `type`, `category`) and filter state (`filterType`, `filterCategory`)
- Derived values (`totalIncome`, `totalExpenses`, `balance`, `filteredTransactions`) are recomputed inline on each render

There is no routing, no state management library, no component split, and no data layer. Any feature work likely starts by extracting pieces of `App.jsx` into separate components under `src/`.

## Context: this is a course starter

Per the README, this repo is the starter for a Claude Code course and **intentionally** ships with a bug, poor UI, and messy code that get fixed during the course. The known bug: `amount` is stored as the raw string from the `<input type="number">` and never coerced, so `totalIncome` / `totalExpenses` perform string concatenation in `reduce` instead of numeric addition. Don't assume problems like this are oversights to silently "clean up" — ask the user whether a finding is in-scope before fixing it.

## Lint config notes

ESLint 9 flat config (`eslint.config.js`) with `@eslint/js` recommended, `eslint-plugin-react-hooks`, and `eslint-plugin-react-refresh` (Vite preset). Unused-vars rule ignores identifiers starting with an uppercase letter or underscore (`varsIgnorePattern: '^[A-Z_]'`).
