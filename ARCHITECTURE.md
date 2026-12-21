# Architecture

## Backend (`backend/app`)

Layers, top to bottom. A layer only imports from the ones below it.

| Layer | Folder | Responsibility |
|---|---|---|
| API | `api/` | HTTP endpoints, request parsing, auth dependencies |
| Services | `services/` | Business logic, no HTTP |
| Repositories | `repositories/` | Database access |
| Models | `models/` | SQLAlchemy models |

Supporting code: `schemas/` (request/response contracts), `integrations/` (thin
clients for Redis, Contentful, Gemini, Cloudinary, Google, HIBP), `middleware/`,
`core/` (config, security, logging, errors).

- Configuration: `config/base.py` holds shared settings; `dev_config.py`,
  `test_config.py` and `prod_config.py` only override what differs. `APP_ENV`
  selects the file.
- Integration clients must not do network work at import time (see the lazy
  Contentful client).
- Tests: `tests/api` (FastAPI TestClient with fakes), `tests/integration`
  (real services, opt-in with `pytest -m integration`).

## Frontend (`frontend/src`)

```
app/         routing only (Next.js App Router)
providers/   app-wide providers
features/    auth, user, account, content  (each exposes index.ts)
components/  ui/ (design system), layout/, feedback/   (shared, feature-agnostic)
lib/         api client, routes, messages, accessibility helpers, generated schema
config/      single runtime config (NEXT_PUBLIC_* only, no secrets)
styles/      shared tokens, reset, typography (component styles are *.module.scss next to each component)
```

Rules enforced by ESLint:

- Import a feature only through its public API: `@/features/auth`, never
  `@/features/auth/api`.
- `components/ui` and `lib` must not import from `features`, `app` or `providers`.
- Feature dependency direction: `account -> auth -> user`, `content` standalone.

## API types

`backend/openapi.json` is generated from FastAPI. `pnpm gen:api-types` (in
`frontend/`) turns it into `src/lib/api/schema.d.ts`. CI fails if either file is
stale. Hand-written types in `features/*/types.ts` can be migrated to the
generated ones incrementally.
