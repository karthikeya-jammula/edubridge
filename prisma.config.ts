// EduBridge AI – Prisma Config (v7)
import "dotenv/config";
import { defineConfig } from "prisma/config";
import path from "path";

export default defineConfig({
  schema: path.join(__dirname, "prisma/schema.prisma"),
  migrations: {
    path: path.join(__dirname, "prisma/migrations"),
  },
  datasource: {
    url: process.env["TURSO_DATABASE_URL"] || process.env["DATABASE_URL"] || "file:./dev.db",
  },
});
