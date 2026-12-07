import { defineConfig } from "cypress";

export default defineConfig({
  projectId: "hfdw8b",

  e2e: {
    baseUrl: "http://localhost:5173"
  }
});