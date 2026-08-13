# News Platform — Backend API

A secure, production-ready REST API built with **Node.js, Express, and MongoDB** that powers the News Platform frontend. Phase 2 of the project — the backend only. No frontend or admin-panel code lives here.

---

## Tech Stack

- Node.js + Express.js
- MongoDB + Mongoose
- JWT authentication (httpOnly cookie or Bearer token)
- bcryptjs for password hashing
- express-validator for request validation
- Helmet, CORS, rate limiting, mongo-sanitize, xss-clean for security
- Multer for image uploads (local disk by default, swappable provider)

---

## 1. Installation

```bash
cd backend
npm install
```

## 2. Environment Variables

Copy the example file and fill in real values:

```bash
cp .env.example .env
```

| Variable | Description |
|---|---|
| `NODE_ENV` | `development` / `production` |
| `PORT` | API port (default `5000`) |
| `CLIENT_URL` | Frontend origin, used for CORS + reset-password links |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret used to sign access tokens — **must be long and random** |
| `JWT_EXPIRES_IN` | Access token lifetime (e.g. `7d`) |
| `JWT_COOKIE_EXPIRES_IN` | Days until the auth cookie expires |
| `RESET_TOKEN_EXPIRES_MINUTES` | Password-reset token validity window |
| `RATE_LIMIT_WINDOW_MINUTES` / `RATE_LIMIT_MAX_REQUESTS` | General API rate limiting |
| `UPLOAD_PROVIDER` | `local` today; swap in the upload service for S3/Cloudinary later |
| `MAX_UPLOAD_SIZE_MB` | Max image upload size |
| `UPLOAD_DIR` | Local disk path for uploaded images |
| `SEED_SUPERADMIN_NAME/EMAIL/PASSWORD` | Credentials used only by the seed script |

> **Never commit `.env`.** Only `.env.example` (with placeholder values) is checked in.

## 3. Running Locally

```bash
# Development (auto-restart with nodemon)
npm run dev

# Production
npm start
```

The API will be available at `http://localhost:5000`. A health check is exposed at `GET /api/health`.

## 4. Seeding the Database

```bash
npm run seed            # inserts demo categories, users, and articles
npm run seed:destroy    # wipes seeded collections
```

The seed script creates one **Super Admin** account plus a demo editor and author.

> ⚠️ **Development credentials only.** The seeded Super Admin (and demo editor/author) passwords are for local testing. Change `SEED_SUPERADMIN_EMAIL` / `SEED_SUPERADMIN_PASSWORD` in `.env` before running against any shared environment, and rotate all seeded passwords immediately if this ever touches production data.

---

## 5. Project Structure

```
backend/
├── src/
│   ├── config/        # env access, MongoDB connection
│   ├── controllers/    # request handlers (thin — delegate to services/models)
│   ├── middleware/     # auth, RBAC, error handling, validation, rate limiting
│   ├── models/          # Mongoose schemas: User, Article, Category, SiteSettings
│   ├── routes/           # Express routers, one per resource
│   ├── services/         # business logic: auth, article queries, uploads, email
│   ├── validators/       # express-validator rule sets per resource
│   ├── utils/             # ApiError, ApiResponse, asyncHandler, pagination, slugify, tokens
│   ├── uploads/            # local image storage (gitignored, kept via .gitkeep)
│   ├── seed/                # database seed script
│   └── app.js                # Express app assembly (middleware + routes)
├── server.js                  # process entrypoint — connects DB, starts HTTP server
├── package.json
├── .env.example
└── README.md
```

---

## 6. Authentication & Authorization

- Login issues a JWT, returned in the response body **and** set as an httpOnly cookie (`token`).
- Protected routes accept either the cookie or an `Authorization: Bearer <token>` header.
- Passwords are hashed with bcrypt (12 salt rounds) and never returned in API responses.
- Password reset uses a random token; only its SHA-256 hash is stored, and the raw token is only ever sent to the user (logged to the console in development, since no email provider is wired in yet — see `src/services/email.service.js`).

### Roles

| Role | Permissions |
|---|---|
| `superAdmin` | Full access: users, categories, articles, settings |
| `editor` | Manage articles and categories; feature/breaking/trending flags |
| `author` | Create and edit **only their own** articles; cannot publish flags like featured/breaking/trending |

---

## 7. API Endpoints

All routes are prefixed with `/api`.

### Auth — `/api/auth`
| Method | Route | Access | Description |
|---|---|---|---|
| POST | `/login` | Public | Log in, returns JWT + user |
| POST | `/logout` | Public | Clears auth cookie |
| POST | `/change-password` | Authenticated | Change your own password |
| POST | `/forgot-password` | Public | Requests a password reset token |
| POST | `/reset-password` | Public | Resets password using a valid token |
| GET | `/me` | Authenticated | Returns the current logged-in user |

### Articles — `/api/articles`
| Method | Route | Access | Description |
|---|---|---|---|
| GET | `/` | Public | Paginated published articles (`?category=`, `?tag=`) |
| GET | `/latest` | Public | Latest published articles |
| GET | `/featured` | Public | Featured articles |
| GET | `/trending` | Public | Trending articles (sorted by views) |
| GET | `/breaking` | Public | Breaking news |
| GET | `/category/:slug` | Public | Articles within a category |
| GET | `/:slug` | Public | Single article by slug |
| PATCH | `/:slug/views` | Public | Increment view count |
| GET | `/admin/all` | Staff | All articles regardless of status (role-scoped for authors) |
| GET | `/admin/:id` | Staff | Single article by id (any status) |
| POST | `/` | Staff | Create an article |
| PATCH | `/:id` | Staff (owner or editor/superAdmin) | Update an article |
| DELETE | `/:id` | Staff (owner or editor/superAdmin) | Delete an article |
| PATCH | `/:id/publish` | Staff | Publish an article |
| PATCH | `/:id/draft` | Staff | Revert an article to draft |
| PATCH | `/:id/feature` | Editor/superAdmin | Toggle featured flag |
| PATCH | `/:id/breaking` | Editor/superAdmin | Toggle breaking flag |
| PATCH | `/:id/trending` | Editor/superAdmin | Toggle trending flag |

### Categories — `/api/categories`
| Method | Route | Access | Description |
|---|---|---|---|
| GET | `/` | Public | Visible categories (`?all=true` + auth returns hidden too) |
| GET | `/:slug` | Public | Category by slug |
| POST | `/` | Editor/superAdmin | Create category |
| PATCH | `/:id` | Editor/superAdmin | Update category |
| DELETE | `/:id` | Editor/superAdmin | Delete category |

### Search — `/api/search`
| Method | Route | Access | Description |
|---|---|---|---|
| GET | `/?q=keyword` | Public | Search published articles by title, Urdu title, excerpt, tags |

### Users — `/api/users` (superAdmin only)
| Method | Route | Description |
|---|---|---|
| GET | `/` | List users (`?role=`, `?q=`) |
| GET | `/:id` | Get user |
| POST | `/` | Create editor/author account |
| PATCH | `/:id` | Update user (name, role, avatar, isActive) |
| PATCH | `/:id/deactivate` | Deactivate account |
| PATCH | `/:id/activate` | Reactivate account |
| DELETE | `/:id` | Delete user |

### Settings — `/api/settings`
| Method | Route | Access | Description |
|---|---|---|---|
| GET | `/` | Public | Site settings (title, logo, socials, contact, languages) |
| PATCH | `/` | superAdmin | Update site settings |

### Uploads — `/api/uploads`
| Method | Route | Access | Description |
|---|---|---|---|
| POST | `/` | Staff | Upload an image (`multipart/form-data`, field `image`) → returns a URL |
| DELETE | `/:filename` | Staff | Delete an uploaded image |

Uploaded images are served statically from `/uploads/<filename>`.

---

## 8. Response Shape

Every response follows the same envelope:

```json
{
  "success": true,
  "message": "Articles retrieved",
  "data": [ /* ... */ ],
  "meta": { "total": 42, "page": 1, "limit": 10, "totalPages": 5, "hasNextPage": true, "hasPrevPage": false }
}
```

Errors:

```json
{
  "success": false,
  "statusCode": 404,
  "message": "Article not found"
}
```

---

## 9. Security Notes

- Helmet sets safe HTTP headers; CORS is locked to `CLIENT_URL`.
- `express-mongo-sanitize` and `xss-clean` strip operator injection and script injection from request bodies/params/query.
- General API rate limiting plus a stricter limiter on auth endpoints (login/forgot-password) to slow brute-force attempts.
- Stack traces are only included in error responses when `NODE_ENV=development`.
- All secrets live in `.env`, which is gitignored; only `.env.example` (placeholders) ships in the repo.

---

## 10. Extending the Backend

- **New upload provider:** edit `src/services/upload.service.js` only — controllers/routes are provider-agnostic.
- **New site settings fields:** add typed fields to `SiteSettings` model, or use the open-ended `extra` field for quick additions without a migration.
- **Real email delivery:** wire a provider into `src/services/email.service.js`; the password-reset flow already calls it.

---

Phase 2 (backend) is now complete and ready to be consumed by the existing frontend and by the upcoming Phase 3 Admin Panel.

 -> admin@example.com / ChangeMe123!
  editor     -> editor@example.com / EditorPass123!
  author     -> author@example.com / AuthorPass123!