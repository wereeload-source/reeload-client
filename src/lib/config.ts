/**
 * The API's address. This is a static site, so the value is written into the JavaScript at build
 * time and anyone can read it: it is an address, never a secret. Set NEXT_PUBLIC_API_URL before
 * `pnpm build` (or in .env.local for `pnpm dev`).
 */
export const API_URL = (process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000").replace(/\/+$/, "");
