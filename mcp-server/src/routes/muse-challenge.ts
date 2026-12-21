import type { Express, Request, Response } from "express";

/** Token served for Meta Muse MCP server domain verification. */
export const MUSE_CHALLENGE_TOKEN =
  "542a435853a1f7bed6d63daf494e4fc148489bb2e6a8080c2282d0b4f9ace114";

/** Only this concrete well-known path is published for Muse verification. */
export const MUSE_CHALLENGE_PATH =
  `/.well-known/muse-challenge/${MUSE_CHALLENGE_TOKEN}` as const;

export const MUSE_CHALLENGE_BODY = `muse-challenge=${MUSE_CHALLENGE_TOKEN}`;

export function mountMuseChallengeRoute(app: Express): void {
  app.get(MUSE_CHALLENGE_PATH, (_req: Request, res: Response) => {
    res.status(200).type("text/plain").send(MUSE_CHALLENGE_BODY);
  });
}
