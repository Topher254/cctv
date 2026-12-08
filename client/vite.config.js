import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  // The client reads prices from ../server so the website and the PDF always agree
  server: { fs: { allow: [".."] }, proxy: { "/api": "http://localhost:5000" } },
});
