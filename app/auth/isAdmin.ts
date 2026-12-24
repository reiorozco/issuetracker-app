import { Session } from "next-auth";

/**
 * Emails allowed to perform destructive actions, from the comma-separated
 * ADMIN_EMAILS env var. Issues do not record who created them, so there is no
 * owner to check against; an explicit allowlist is the safe default.
 * Empty or unset means nobody is an admin (fail closed).
 */
function adminEmails(): string[] {
  return (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
}

export function isAdmin(session: Session | null): boolean {
  const email = session?.user?.email?.trim().toLowerCase();
  if (!email) return false;
  return adminEmails().includes(email);
}
