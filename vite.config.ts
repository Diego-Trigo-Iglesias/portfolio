import { defineConfig } from "vitest/config";
import vue from "@vitejs/plugin-vue";
import { fileURLToPath, URL } from "node:url";

export default defineConfig({
  base: "/portfolio/",
  plugins: [vue()],
  server: {
    port: 3000,
    strictPort: true,
    host: true,
  },
  test: {
    env: { BASE_URL: "/portfolio/" },
  },
  resolve: {
    extensions: [".js", ".jsx", ".ts", ".tsx", ".json"],
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  assetsInclude: ["**/*.svg", "**/*.png", "**/*.jpg", "**/*.webp"],
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `@use "/src/assets/styles/mixins.scss";`,
      },
    },
  },
  build: {
    outDir: "./dist",
    sourcemap: false,
    emptyOutDir: true,
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      output: {
        assetFileNames: "assets/[hash].[ext]",
        entryFileNames: "chunks/[name]-[hash].js",
        chunkFileNames: "chunks/[hash].js",
        manualChunks(id: string) {
          if (id.includes("node_modules/three")) return "vendor-three";
          if (id.includes("node_modules/gsap")) return "vendor-gsap";
          if (id.includes("node_modules/vue")) return "vendor-vue";
        },
      },
    },
  },
});
