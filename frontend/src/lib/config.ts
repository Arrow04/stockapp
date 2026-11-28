/**
 * API configuration. Override with NEXT_PUBLIC_API_URL at build/start time.
 * Default keeps the original localhost:8000 behavior.
 *
 * Examples:
 *   NEXT_PUBLIC_API_URL=http://localhost:8001 npm run dev
 *   echo "NEXT_PUBLIC_API_URL=http://localhost:8001" > .env.local
 */
export const API_BASE =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") || "http://localhost:8000";

export const WS_BASE = API_BASE.replace(/^http/, "ws");
