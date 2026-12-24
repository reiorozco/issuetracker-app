const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

/** Formats a date as e.g. "Jan 1, 2023". */
export function formatDate(date: Date): string {
  return dateFormatter.format(date);
}

const MAX_INT_ID = 2_147_483_647; // Postgres INTEGER (SERIAL), the type of Issue.id

/**
 * Parses an issue id from a route segment. Returns null unless the segment is
 * a positive integer that fits the column, so callers can answer 400/404
 * instead of letting Prisma throw.
 */
export function parseIssueId(value: string): number | null {
  if (!/^\d{1,10}$/.test(value)) return null;
  const id = Number(value);
  return id >= 1 && id <= MAX_INT_ID ? id : null;
}
