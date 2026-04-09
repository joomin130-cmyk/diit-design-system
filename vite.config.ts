import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "path";

export default defineConfig({
  plugins: [react()],
  root: "src/docs",
  resolve: {
    alias: {
      "@dds/components": resolve(__dirname, "src/components"),
      "@dds/tokens": resolve(__dirname, "src/tokens"),
    },
  },
  server: {
    port: 3456,
  },
});
