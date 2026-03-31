import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [
    react(),
  ],
  server: {
    proxy: {
      "/api": {
        target: "https://pd.dev.dg-prod.su",
        changeOrigin: true,
        secure: false,
      },
    },
  }
})

