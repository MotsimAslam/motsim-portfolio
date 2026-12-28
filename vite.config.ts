import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import fs from "fs";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(),
    {
      name: "private-admin-page",
      closeBundle() {
        const dist = path.resolve(__dirname, "dist");
        fs.mkdirSync(path.join(dist, "src"), { recursive: true });
        fs.copyFileSync(path.resolve(__dirname, "admin.html"), path.join(dist, "motsim-studio-7k3p.html"));
        fs.copyFileSync(path.resolve(__dirname, "src/admin.js"), path.join(dist, "src/admin.js"));
        fs.copyFileSync(path.resolve(__dirname, "src/admin.css"), path.join(dist, "src/admin.css"));
      },
    },
    mode === 'development' &&
    componentTagger(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
