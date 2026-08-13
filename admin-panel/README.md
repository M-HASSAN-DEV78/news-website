# Wire Desk — Admin Panel (Phase 3)

A production-ready React admin panel for the News Platform, built to sit on top
of the existing Phase 2 Express/MongoDB backend and Phase 1 public frontend.
Neither of those was touched — this is a standalone Vite app that talks to
your backend over REST.

## Quick start

```bash
npm install
cp .env.example .env      # then set VITE_API_BASE_URL to your backend
npm run dev                # http://localhost:5173
npm run build               # production build to dist/
```

## Stack

- React 19 + Vite
- React Router v7 (protected routes, role-gated routes)
- Axios (centralized client with JWT + 401 handling)
- Tailwind CSS (design tokens in `tailwind.config.js`)
- react-hot-toast (notifications)
- lucide-react (icons), date-fns (dates), recharts (available, not yet wired
  into a chart — the dashboard currently uses stat cards + an edition strip)

## Project structure

```
src/
  api/            One file per resource (auth, articles, categories, users,
                   settings, uploads, dashboard) + a shared axios client.
                   Every assumed request/response shape is documented in a
                   comment at the top of its file — see "API assumptions" below.
  components/
    layout/        Sidebar, Topbar, AdminLayout, SessionWatcher (auto-logout)
    ui/            Reusable primitives: Button, Input, Select, Modal,
                    ConfirmDialog, DataTable, Pagination, Stamp (status
                    badge), EmptyState, ErrorState, Skeleton, ImageUpload
    articles/       ArticleForm, RichTextEditor
    dashboard/      StatCard, EditionStrip
  contexts/        AuthContext (session, login/logout, role helpers)
  hooks/           useAuth, useToast, useDebounce, useConfirm
  pages/           One folder per feature area (auth, dashboard, articles,
                    categories, users, settings, media, profile)
  routes/          ProtectedRoute (requires auth), RoleRoute (requires role)
  utils/           slugify, read-time estimate, JWT decode (for session expiry)
```

## Authentication & sessions

- JWT is stored in `localStorage` (if "Remember me" is checked) or
  `sessionStorage` otherwise, and attached as `Authorization: Bearer <token>`
  on every request via an axios interceptor.
- A 401 response from any endpoint clears the session and redirects to
  `/login` — no route in the app assumes it's logged in without checking.
- `SessionWatcher` decodes the JWT's `exp` claim client-side (never trusted
  for authorization, only for UX) and automatically logs the user out —
  with a one-minute warning toast — right when the token expires.

## Roles

`superAdmin`, `editor`, `author`, matching the backend. `/users` and
`/settings` are wrapped in `<RoleRoute roles={["superAdmin"]} />` and are
also hidden from the sidebar for other roles. The article list additionally
scopes an author's default view to their own articles client-side — the
backend is still the source of truth for what an author is actually allowed
to fetch or write.

## API assumptions — read this before wiring up the real backend

Per the brief, the backend was not touched or redesigned. Every endpoint
this app calls, and the exact request/response shape it expects, is
documented as a comment at the top of the matching file in `src/api/`.
Summary:

| Area | Base | Notes |
|---|---|---|
| Auth | `/auth/login`, `/auth/me`, `/auth/logout`, `/auth/change-password`, `/auth/forgot-password`, `/auth/reset-password` | Login returns `{ token, user }`. `user.role` is one of the three roles above. |
| Articles | `/articles` (GET list w/ `page,limit,search,category,status,author`, POST, GET/PUT/DELETE `:id`), `PATCH /articles/:id/status`, `PATCH /articles/:id/flags` | `title/excerpt/content` are `{ en, ur }` objects. List responses are `{ data, total, page, pages }`. |
| Categories | `/categories` (GET, POST, PUT/DELETE `:id`), `PATCH /categories/:id/visibility` | `name` is `{ en, ur }`. |
| Users | `/users` (GET, POST, PUT/DELETE `:id`), `PATCH /users/:id/status`, `POST /users/:id/reset-password` | superAdmin only in the UI. |
| Settings | `GET/PUT /settings` | Singleton document. |
| Uploads | `POST /uploads` (multipart, field `image`), `GET /uploads`, `DELETE /uploads/:id` | Returns `{ data: { url, filename, _id } }`. |
| Dashboard | `GET /dashboard/stats` (optional) | If this 404s, the dashboard derives the same numbers client-side from `/articles`, `/categories`, `/users` — so the page works even if this convenience endpoint isn't implemented yet. |

**If your real backend's field names differ** (e.g. flat `titleEn`/`titleUr`
instead of nested `title: { en, ur }`, or `{ errors: [...] }` error bodies
instead of `{ message }`), the fix is localized: adjust the mapping in the
relevant `src/api/*.js` file (and `ArticleForm`'s `toFormState`/`buildPayload`
for the nested-language fields) rather than any page or component — that's
the point of the centralized API layer.

## Design

Editorial "wire service" identity distinct from a generic admin template:
ink-navy sidebar, warm paper background, a serif display face (Source Serif 4)
for headings, monospace (IBM Plex Mono) for metadata/timestamps/counters, and
a press-stamp style badge (`Stamp` component) for statuses instead of plain
pills. The dashboard's "Edition strip" is the signature element — a wire-desk
ticker restating the day's key counts instead of another card grid.

## Known intentional simplifications

- The rich text editor is a small `contentEditable`-based component (no
  ProseMirror/Slate dependency) — appropriate for an internal CMS; swap it
  out later if collaborative editing is ever needed.
- "Preview" opens `/preview/:slug` in a new tab, which is expected to be
  wired up to the Phase 1 public frontend once that's connected to the
  backend (per the brief, Phase 1 still uses mock data for now).
