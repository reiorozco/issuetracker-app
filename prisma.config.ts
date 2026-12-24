import path from "node:path";
import { config } from "dotenv";
import { defineConfig } from "prisma/config";

config({ path: ".env.local", quiet: true });

// `process.env` instead of `env()`: `prisma generate` (postinstall, CI) does not
// need a database URL, but `env()` throws when the variable is missing.
// Commands that connect (`migrate`, `db`) still require a URL: Neon's direct
// (unpooled) URL when present, since migrations should not go through the pooler.
// https://www.prisma.io/docs/orm/v7/reference/prisma-config-reference
export default defineConfig({
  schema: path.join("prisma", "schema.prisma"),
  migrations: { path: path.join("prisma", "migrations") },
  datasource: {
    url: process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL ?? "",
  },
});
