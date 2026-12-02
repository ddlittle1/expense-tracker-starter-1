# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — start the Vite dev server at http://localhost:5173
- `npm run build` — production build to `dist/`
- `npm run preview` — serve the built `dist/` locally
- `npm run lint` — run ESLint across the repo

No test framework is configured.

## Architecture

Single-page React 19 app scaffolded with Vite. No routing, no state management library. Transactions and theme preference persist to `localStorage` (keys `et-transactions`, `et-theme`); on first load `App` falls back to a hardcoded seed list and the system `prefers-color-scheme`.

Components (all under `src/`):

- **`App.jsx`** — owns the `transactions` and `theme` state. Lazy initializers read from `localStorage` (parse errors / non-array payloads fall back to `SEED_TRANSACTIONS`). Separate `useEffect`s mirror each piece of state back to `localStorage` and set `document.documentElement.dataset.theme` for CSS. Composes the four children and passes data down. Also defines an inline `ThemeToggle` button (sun/moon SVG) that lives in the mast.
- **`Summary.jsx`** — receives `transactions`; derives income/expenses/balance and renders three stat cards (`stat--in`, `stat--out`, `stat--primary`) with colored top-strip tabs.
- **`CategoryChart.jsx`** — receives `transactions`, groups expenses by category, renders a vertical bar chart. Each bar gets a per-category color from a local `categoryColor` map; heights are pixel values (max 200px) scaled from the largest category so percent-height-in-flex issues don't apply.
- **`TransactionForm.jsx`** — owns its own form-input state (`description`, `amount`, `type`, `category`); calls `onAdd(transaction)` with a fully-built transaction (including `id`, `date`, and `Number(amount)` coercion).
- **`TransactionList.jsx`** — receives `transactions`, `onDelete`, and `onClear`; owns its own filter state (`filterType`, `filterCategory`) and renders the filter controls, table, a per-row Delete button, and a "Clear all" button (hidden when the list is empty). Both Delete and Clear go through local handlers that call `window.confirm` before invoking the respective setter — confirmation stays a UI concern, kept out of `App`'s setters so they remain pure state mutations.
- **`constants.js`** — shared `categories` array, consumed by both `TransactionForm` and `TransactionList`.

Data flow: `App` owns the list; each child owns the local UI state it needs. Mutations flow up via `onAdd` / `onDelete`; the updated list flows back down as a prop, so `Summary` totals and `TransactionList` filtering stay in sync automatically.

## Context: this is a course starter

Per the README, this repo is the starter for a Claude Code course and **intentionally** ships with poor UI and messy code that get fixed during the course. The original string-amount bug (totals string-concatenated instead of summing) has been fixed — `amount` is now a number everywhere, with `handleSubmit` coercing the form input via `Number()`. Don't assume other rough edges are oversights to silently "clean up" — ask the user whether a finding is in-scope before fixing it.

## Lint config notes

ESLint 9 flat config (`eslint.config.js`) with `@eslint/js` recommended, `eslint-plugin-react-hooks`, and `eslint-plugin-react-refresh` (Vite preset). Unused-vars rule ignores identifiers starting with an uppercase letter or underscore (`varsIgnorePattern: '^[A-Z_]'`).
