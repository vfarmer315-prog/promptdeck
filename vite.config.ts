import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
// `base` is read from an env var so the same build works on Vercel/Netlify
// (root path) and GitHub Pages (served from /<repo>/).
export default defineConfig({
  base: process.env.VITE_BASE_PATH ?? "/",
  plugins: [react()],
});
