// apps/backend/prisma.config.ts
import { config } from "dotenv";
import path from "path";

config({ path: path.resolve(__dirname, ".env") });

export default {};
