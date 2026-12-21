/**
 * Single source of runtime configuration.
 *
 * Only NEXT_PUBLIC_* variables are exposed to the browser, so never put
 * secrets here. Environment-specific values come from .env.development /
 * .env.production / .env.test (handled by Next.js), not from separate files.
 */

// Public OAuth client IDs are not secrets. The fallback keeps the previous
// behavior when NEXT_PUBLIC_GOOGLE_CLIENT_ID is not set.
const DEFAULT_GOOGLE_CLIENT_ID =
  "911208918740-spdmveeikpdcurrab50ajtv7g1u4mhti.apps.googleusercontent.com";

export const CONFIG = {
  api: {
    baseUrl: process.env.NEXT_PUBLIC_API_BASE_URL,
  },

  google: {
    clientId:
      process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID ?? DEFAULT_GOOGLE_CLIENT_ID,
  },

  cv: {
    maxFileSize: 5 * 1024 * 1024,
    allowedFileTypes: ["application/pdf"],
  },
} as const;
