# Helpdesk Ticket Board

## Part 1 — Environment Setup
- Generated with `npx create-next-app@latest` using the required answers (No TypeScript, ESLint Yes, Tailwind Yes, src directory Yes, App Router Yes, no custom aliases).
- Install dependencies with `npm install`, start the dev server via `npm run dev`, and browse to `http://localhost:3000`.

## Getting Started
1. `npm install`
2. `npm run dev`
3. Visit `http://localhost:3000`

## Feature Checklist (Grading Rubric)
- [x] **Project Setup & Structure** — Next.js App Router with Tailwind styling and the documented README.
- [x] **Components + JSX + Keys** — Dedicated components under `src/app/components/` with stable `ticket.id` keys.
- [x] **Props + Lifting State** — `Board` lifts tickets, filters, search, queue maps, and shares callbacks downstream.
- [x] **State + Controlled Inputs** — Status, priority, and search inputs are fully controlled through React state.
- [x] **Effects + Cleanup** — Initial fetch plus live update interval with cleanup on unmount.
- [x] **UX + Conditional Rendering** — Loading, error, and empty messaging plus disabled queue buttons.

## Feature Highlights
- Tickets are fetched from `/api/tickets`, which returns 13 seed records with varied status/priority.
- Users can filter by status/priority, search by keyword, and queue tickets with quick remove/clear actions.
- Ticket cards show live status/priority updates every 6–10 seconds, updating `updatedAt` to keep the list fresh.
