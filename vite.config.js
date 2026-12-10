import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    // En desarrollo, /api/... se reenvía a la API externa (evita problemas de CORS)
    proxy: {
      "/api": {
        target: "http://universities.hipolabs.com",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ""),
      },
    },
  },
});
