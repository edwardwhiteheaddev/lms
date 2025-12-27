// Prisma ORM v7+ configuration
// - Connection URL is configured here (not in schema.prisma)
// - We explicitly load env files because Prisma CLI doesn't automatically load Next.js envs

import { config as loadEnv } from "dotenv";

// Load .env first, then .env.local (override)
loadEnv({ path: ".env" });
loadEnv({ path: ".env.local", override: true });

import { defineConfig } from "prisma/config";

export default defineConfig({
    schema: "prisma/schema.prisma",
    migrations: {
        path: "prisma/migrations",
    },
    // Use process.env directly so commands like `prisma generate` can still run
    // in environments where DATABASE_URL is intentionally not present.
    datasource: {
        url: process.env.PRISMA_DATABASE_URL ?? process.env.DATABASE_URL ?? "",
    },
});
