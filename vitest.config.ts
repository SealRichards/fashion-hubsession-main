import path from "path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
      "@src": path.resolve(import.meta.dirname, "./src"),
      "@/env": path.resolve(import.meta.dirname, "./env.ts"),
      "@env": path.resolve(import.meta.dirname, "./env.ts"),
    },
  },
  test: {
    environment: "jsdom",
    globals: false,
    css: false,
    setupFiles: ["./vitest.setup.ts"],
    pool: "threads",
    testTimeout: 30000,
    exclude: ["node_modules/**", "e2e/**", ".next/**"],
    env: {
      TZ: "UTC",
    },
  },
});

