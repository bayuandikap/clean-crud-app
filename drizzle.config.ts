import { defineConfig } from 'drizzle-kit';
import * as dotenv from 'dotenv';

// Explicitly point to Next.js's local environment file
dotenv.config({ path: '.env.local' });

export default defineConfig({
  out: './src/db/migrations',
  schema: './src/db/*.ts', 
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});