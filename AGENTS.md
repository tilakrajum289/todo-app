# AGENTS.md

Instructions for any AI coding agent working in this repository.

## Project Overview

A **Todo web app** built with React. Users can sign up, sign in, and after
logging in they land on a **Dashboard** where they manage their todos.

### Core features
1. **Sign Up page** (`/signup`): name, email, password, confirm password.
2. **Sign In page** (`/signin`): email, password, "Don't have an account? Sign up" link.
3. **Dashboard** (`/dashboard`, protected): shown only after login.
   - Greeting with the user's name and a Sign Out button
   - Add, edit, complete/uncomplete, and delete todos
   - Filter: All / Active / Completed
   - Summary stats: total, active, completed
4. **Routing rules**
   - `/` redirects to `/dashboard` if logged in, otherwise `/signin`
   - Logged-in users visiting `/signin` or `/signup` are redirected to `/dashboard`
   - Logged-out users visiting `/dashboard` are redirected to `/signin`
   - Unknown routes show a simple 404 page

## Tech Stack

- React 18+ with **Vite**
- **TypeScript** (strict mode)
- **React Router** v6+ for routing
- **React Context + hooks** for auth and todo state (no Redux)
- **React Hook Form + Zod** for form handling and validation
- **Tailwind CSS** for styling
- **Vitest + React Testing Library** for tests

## Project Structure

```
src/
  components/        # Reusable UI (Button, Input, TodoItem, TodoList, Navbar)
  pages/             # SignIn.tsx, SignUp.tsx, Dashboard.tsx, NotFound.tsx
  context/           # AuthContext.tsx, TodoContext.tsx
  services/          # authService.ts, todoService.ts (data layer)
  hooks/             # useAuth.ts, useTodos.ts
  routes/            # AppRoutes.tsx, ProtectedRoute.tsx, PublicOnlyRoute.tsx
  types/             # User, Todo, shared types
  utils/             # helpers, validators (Zod schemas)
  App.tsx
  main.tsx
```

## Authentication & Data

- The auth and todo logic lives **only** in `src/services/`. Components never
  call storage or network APIs directly.
- **Default implementation:** a mock backend using `localStorage` (users and
  todos are stored per user). This keeps the app runnable with zero setup.
- Services must be written behind a clear interface so the mock can later be
  swapped for a real backend (Firebase, Supabase, or a custom REST API)
  without touching components.
- Even in mock mode: never store plain-text passwords. Hash them (e.g. Web
  Crypto SHA-256 with a salt) and note in a comment that this is for demo
  purposes only and a real backend must be used in production.
- Persist the session (current user/token) so a page refresh keeps the user
  logged in. Sign Out clears it.

## Validation Rules

- Email: valid format
- Password: minimum 8 characters, at least one letter and one number
- Confirm password must match
- Todo title: required, 1–200 characters, trimmed
- Show inline field errors and a general error for failed sign in
  ("Invalid email or password") and duplicate sign up ("Email already registered")

## UI / UX Guidelines

- Clean, modern, responsive (mobile first)
- Centered card layout for Sign In / Sign Up
- Loading state on submit buttons; disable them while submitting
- Accessible: labels on all inputs, `aria-live` for errors, visible focus
  states, keyboard-friendly (Enter submits forms)
- Empty states (e.g. "No todos yet. Add your first one!")
- Confirm before deleting a todo (or provide undo)

## Coding Conventions

- Function components and hooks only; no class components
- One component per file, PascalCase filenames for components, camelCase for utils
- Keep components small; extract logic into hooks
- No `any`; define types in `src/types`
- No unused code, console logs, or commented-out blocks
- Use named exports except for pages (default export)
- Prefer early returns and descriptive names

## Commands

```bash
npm install        # install dependencies
npm run dev        # start dev server
npm run build      # production build
npm run lint       # lint
npm run test       # run tests
```

## Definition of Done

- App runs with `npm run dev` with no errors or warnings
- `npm run build`, `npm run lint`, and `npm run test` all pass
- All routing rules above work, including refresh while logged in
- Sign up, sign in, sign out, and all todo actions work end to end
- Tests cover: form validation, protected route redirect, add/toggle/delete todo
- README explains setup, features, and how to swap the mock backend

## Agent Behavior Rules

- Read this file fully before making changes.
- Build in small steps: scaffold, auth pages, routing, dashboard, polish, tests.
- Run lint and tests after each major step and fix failures before continuing.
- Do not add libraries beyond the stack above without asking.
- Do not change the folder structure or routing rules without asking.
- Never commit secrets; use `.env` files and provide `.env.example`.
- If something is ambiguous, choose the simplest reasonable option and note
  the assumption in your summary.