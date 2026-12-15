# CLAUDE.md

@AGENTS.md

The file above contains the full project spec (features, stack, structure,
conventions, and definition of done). The notes below are specific to how
Claude should work in this repo.

## Quick Context

React + Vite + TypeScript Todo app with Sign Up, Sign In, and a protected
Dashboard. Auth and data go through `src/services/` (localStorage mock by
default, swappable later).

## Workflow

1. **Plan first.** For any non-trivial task, outline the steps briefly before
   writing code.
2. **Build in this order:**
   1. Scaffold the Vite + React + TS project and install dependencies
   2. Types and service layer (`authService`, `todoService`)
   3. `AuthContext` and route guards (`ProtectedRoute`, `PublicOnlyRoute`)
   4. Sign Up and Sign In pages with validation
   5. Dashboard with todo CRUD, filters, and stats
   6. Styling polish, empty/loading/error states, accessibility pass
   7. Tests and README
3. **Verify as you go.** After each step run `npm run lint` and
   `npm run test`, and `npm run build` at the end. Fix issues before moving on.
4. **Summarize at the end:** what was built, how to run it, and any
   assumptions made.

## Rules

- Keep changes minimal and focused on the request; don't refactor unrelated code.
- Don't install new dependencies outside the stack in AGENTS.md without asking.
- Never put secrets in the repo; use `.env` and keep `.env.example` updated.
- Never store plain-text passwords, even in the mock backend.
- Components must not touch `localStorage` or network calls directly; go
  through services and hooks.
- Keep TypeScript strict; avoid `any` and non-null assertions.
- Prefer editing existing files over creating new ones when it fits.

## Good Prompts to Use With This Repo

- "Scaffold the project following AGENTS.md and get `npm run dev` working."
- "Implement the Sign Up page with Zod validation and tests."
- "Add the protected Dashboard route and redirect logic."
- "Add todo filtering (All / Active / Completed) with tests."
- "Swap the mock auth service for Supabase/Firebase, keeping the same interface."

## Before Saying "Done"

- [ ] `npm run lint`, `npm run test`, and `npm run build` pass
- [ ] Logged-out user cannot reach `/dashboard`
- [ ] Logged-in user is redirected away from `/signin` and `/signup`
- [ ] Refresh keeps the session; Sign Out clears it
- [ ] README is up to date