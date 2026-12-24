import { NextRequest } from "next/server";

/**
 * Reads a JSON request body. Returns `{ ok: false }` for a missing or
 * malformed body so the handler can answer 400 instead of crashing with 500.
 */
export async function readJson(
  request: NextRequest,
): Promise<{ ok: true; body: unknown } | { ok: false }> {
  try {
    return { ok: true, body: await request.json() };
  } catch {
    return { ok: false };
  }
}
