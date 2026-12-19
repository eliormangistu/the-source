# THE SOURCE Frontend

The frontend is a Next.js application for fragrance discovery, personalized exploration, ingredient research, and fragrance content delivery.

## Stack

- Next.js 16
- React 19
- TypeScript
- Sass
- pnpm
- ESLint

## Local Setup

Copy the example environment file:

```bash
cp .env.example .env.local
```

In PowerShell, use:

```powershell
Copy-Item .env.example .env.local
```

Configure the backend API URL in `.env.local` according to the environment configuration used by the application.

For local development, the backend typically runs at:

```env
NEXT_PUBLIC_BACKEND_API_URL=http://127.0.0.1:8000
```

Use HTTPS for deployed environments.

Install dependencies and start the development server:

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`.

## Scripts

```bash
pnpm dev      # Start the development server
pnpm lint     # Run ESLint
pnpm build    # Create a production build
pnpm start    # Serve a production build
```

## Structure

```text
src/
├── api/          Typed backend calls and shared API client
├── app/          Next.js routes and layouts
├── components/   Reusable UI components
├── config/       Runtime configuration
├── constants/    Shared application constants
├── env/          Environment-specific configuration
├── lib/          Shared utilities
├── types/        TypeScript contracts
└── validations/  Client-side validation
```

The application uses Next.js App Router. Route groups organize pages without affecting their public URLs.

## Backend API and Authentication

The frontend communicates with the FastAPI backend through the shared API client and typed API functions in `src/api/`.

The API client is responsible for:

- Centralizing backend communication.
- Including cookies in requests where required.
- Attaching CSRF headers to state-changing requests.
- Handling API responses and errors consistently.

Keep frontend request and response types aligned with the backend Pydantic schemas.

Authentication is handled by the backend. Never store passwords, access tokens, or sensitive credentials in browser storage or application logs.

Production API communication must use HTTPS.

## Content Management

Contentful is used as the content management system for application content.

The frontend consumes content through the backend API rather than accessing Contentful directly.

This keeps Contentful credentials on the server and centralizes content retrieval and response formatting in the backend.

## Validation

Run linting after frontend changes:

```bash
pnpm lint
```

Run a production build after changes affecting routes, rendering, configuration, or production compilation:

```bash
pnpm build
```

There is no separate test script unless one is explicitly configured in `package.json`.