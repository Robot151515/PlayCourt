import path from "node:path";
import { defineConfig } from "prisma/config";
import * as dotenv from "dotenv";

// Load .env.local first, then .env as fallback
dotenv.config({ path: path.resolve(".env.local") });
dotenv.config({ path: path.resolve(".env") });

export default defineConfig({
  schema: path.join("prisma", "schema.prisma"),
});
