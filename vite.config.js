import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";
import tagger from "@dhiwise/component-tagger";

// https://vitejs.dev/config/
export default defineConfig({
  // هذا السطر يحدد مسار GitHub Pages
  base: '/Ecommerce-Rahba/',

  // هذا يغيّر مجلد الخرج من dist إلى build
  build: {
    outDir: "build",
    chunkSizeWarningLimit: 2000,
  },

  plugins: [tsconfigPaths(), react(), tagger()],

  server: {
    port: "4028",
    host: "0.0.0.0",
    strictPort: true,
    allowedHosts: ['.amazonaws.com', '.builtwithrocket.new']
  }
});
