# NEWSROOM — Frontend (Phase 1)

A production-oriented public frontend for a bilingual (English/Urdu) news
platform, built with React + Vite. This is the **frontend only** — see
"What's next" below for backend/admin phases.

## Getting started

```bash
npm install
npm run dev       # start local dev server (Vite prints the URL, default http://localhost:5173)
npm run build     # production build → dist/
npm run preview   # serve the production build locally
```

## What's included

- **Homepage** — hero, breaking ticker, latest, trending/most-read sidebar,
  and a section per major category, newsletter signup.
- **Article page** — headline, byline, hero image with caption, body copy,
  share buttons, tags, author card, related stories, trending sidebar.
- **Category pages** (`/category/:category`) — one reusable template for
  every category, with a featured story, paginated list, and sidebar.
  `/category/trending` is a special case showing the trending feed.
- **Search** (`/search?q=...`) — mock client-side search today, structured
  to call `GET /api/articles/search?q=` later.
- **Static pages** — About, Contact (non-submitting form), Privacy, Terms.
- **404** — also reused for "article not found" and "category not found".
- **Full English/Urdu language switch** with RTL layout, Urdu typography
  (Noto Nastaliq Urdu for headlines, Noto Sans Arabic for body text), and
  a translated string table in `src/context/LanguageContext.jsx`.
- Responsive down to small mobile: off-canvas mobile menu, adaptive grids,
  no horizontal overflow.
- Loading skeletons, empty states, and error states throughout.

## Architecture

```
src/
├── assets/            (placeholder for real brand assets)
├── components/
│   ├── common/         Breadcrumbs, Pagination, ShareButtons, Skeletons, StateMessage, SocialIcon
│   ├── layout/          Header, MobileMenu, BreakingTicker, Footer, SearchBar, LanguageSwitcher, Layout
│   ├── news/             ArticleCard (variant-based), TrendingList
│   └── sections/         HeroSection, CategorySection, TrendingSidebar, NewsletterSection
├── context/            LanguageContext (en/ur + RTL)
├── data/               categories.js, articles.js — the mock dataset
├── hooks/               useAsync, useDocumentMeta
├── pages/               HomePage, ArticlePage, CategoryPage, SearchPage, About/Contact/Privacy/Terms, NotFoundPage
├── services/            articleService.js — the future API layer
├── styles/              tokens.css (design system), global.css
└── utils/                date.js formatting helpers
```

### Design system

Editorial "ink & paper" palette (`src/styles/tokens.css`): warm ivory paper,
a deep pine-ink masthead, one wire-service red reserved for breaking news
and urgency, a teal for navigation/links, and a muted gold for trending
markers. Type pairs a serif display face with Inter for UI text, and
Noto Nastaliq Urdu / Noto Sans Arabic for Urdu content.

### Mock data → future API

`src/data/articles.js` and `src/data/categories.js` hold realistic bilingual
mock content shaped like the planned MongoDB schema. **Every** component
reads through `src/services/articleService.js`, never the data files
directly — each function there is a stand-in for one REST endpoint (see
the comment above each function, e.g. `GET /api/articles/:slug`) and
already returns a Promise. When the Phase 2 backend exists, only the
bodies of these service functions need to change.

## What remains for later phases

- **Phase 2 — Backend:** Node.js/Express/MongoDB REST API matching the
  endpoints referenced in `articleService.js`.
- **Phase 3 — Admin panel:** login, article CRUD, category/author/user
  management, breaking/featured/trending controls, analytics.
- **Phase 4 — Integration:** point `articleService.js` at the real API,
  add real authentication-aware routes.
- **Phase 5 — Production:** SEO metadata via SSR or prerendering, image
  optimization, real analytics, environment variables, deployment to
  Render, custom domain.

## Known limitations (frontend-only stage)

- All data is static/mocked with an artificial network delay — nothing is
  persisted.
- The newsletter and contact forms don't send anywhere; they only show a
  local success state.
- Images are neutral placeholder photography (picsum.photos), not final
  brand imagery.
- No automated tests yet.
- SEO meta tags are set client-side (`useDocumentMeta`); a production
  deployment should add proper SSR/prerendering for real crawlability.
