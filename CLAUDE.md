# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — start the Vite dev server at http://localhost:5173
- `npm run build` — production build to `dist/`
- `npm run preview` — serve the built `dist/` locally
- `npm run lint` — run ESLint across the repo

No test framework is configured.

## Architecture

Single-page React 19 app scaffolded with Vite. No routing, no state management library, no persistence layer — the seeded `transactions` list lives in React state only.

Components (all under `src/`):

- **`App.jsx`** — owns the `transactions` state (seeded with a hardcoded array) plus `addTransaction` and `deleteTransaction(id)` setters. Composes the three children and passes data down.
- **`Summary.jsx`** — receives `transactions` as a prop; derives `totalIncome`, `totalExpenses`, and `balance` internally and renders the three summary cards.
- **`TransactionForm.jsx`** — owns its own form-input state (`description`, `amount`, `type`, `category`); calls `onAdd(transaction)` with a fully-built transaction (including `id`, `date`, and `Number(amount)` coercion).
- **`TransactionList.jsx`** — receives `transactions` and `onDelete`; owns its own filter state (`filterType`, `filterCategory`) and renders the filter controls, table, and a per-row Delete button. The button goes through a local `handleDelete` that calls `window.confirm` before invoking `onDelete(t.id)` — the confirmation is a UI concern deliberately kept out of `App`'s `deleteTransaction`, so the setter stays a pure state mutation.
- **`constants.js`** — shared `categories` array, consumed by both `TransactionForm` and `TransactionList`.

Data flow: `App` owns the list; each child owns the local UI state it needs. Mutations flow up via `onAdd` / `onDelete`; the updated list flows back down as a prop, so `Summary` totals and `TransactionList` filtering stay in sync automatically.

## Context: this is a course starter

Per the README, this repo is the starter for a Claude Code course and **intentionally** ships with poor UI and messy code that get fixed during the course. The original string-amount bug (totals string-concatenated instead of summing) has been fixed — `amount` is now a number everywhere, with `handleSubmit` coercing the form input via `Number()`. Don't assume other rough edges are oversights to silently "clean up" — ask the user whether a finding is in-scope before fixing it.

## Lint config notes

ESLint 9 flat config (`eslint.config.js`) with `@eslint/js` recommended, `eslint-plugin-react-hooks`, and `eslint-plugin-react-refresh` (Vite preset). Unused-vars rule ignores identifiers starting with an uppercase letter or underscore (`varsIgnorePattern: '^[A-Z_]'`).
