import { MUSE_CHALLENGE_PATH } from "../routes/muse-challenge.js";

/** Routes that must stay reachable without Host/Origin guards (probes, favicons, crawlers, etc.). */
export const PUBLIC_UNGUARDED_PATHS = new Set([
  "/health",
  "/robots.txt",
  "/favicon.ico",
  "/favicon-64.png",
  "/logo.svg",
  "/.well-known/openai-apps-challenge",
  MUSE_CHALLENGE_PATH,
]);

export function isPublicUnguardedPath(path: string, method: string): boolean {
  if (method === "GET" && path === "/") {
    return true;
  }
  return PUBLIC_UNGUARDED_PATHS.has(path);
}
