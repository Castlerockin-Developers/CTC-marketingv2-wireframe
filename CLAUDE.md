# CTC marketing site v2

Next.js 15 static export (App Router, Tailwind 3). Read `.agents/site-brief.md` before changing pages; README has deploy notes.

## Commands
- `npm run dev` : http://localhost:3100
- `npm run build` : static export to `out/`
- `npm run lint` / `npm run typecheck`
- `npm test` : Playwright smoke tests (starts dev server itself, 375px and 1280px, screenshots in `test-results/shots/`)

## Done means
After any change: `npm run typecheck`, `npm run lint`, and `npm test` pass (or the failure is reported, not hidden). For UI changes, look at the screenshots. A hook already runs typecheck after every edit.

## Rules
- Tailwind classes and tokens in `app/globals.css` / `tailwind.config.ts`; no new UI deps without asking.
- No horizontal overflow at 375px; every page has one `h1`.
- Add new pages to `content/routes.ts` (links use `ROUTES.x`, lint blocks literal `href="/…"`) and to `tests/smoke.spec.ts` paths.
