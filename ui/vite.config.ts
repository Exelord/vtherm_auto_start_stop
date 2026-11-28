import { defineConfig } from "vite";

// `npx vite` serves the plugin from http://localhost:5173 while you work on it.
// The dashboard imports the module from another origin, so the server must
// allow it with Access-Control-Allow-Origin.
export default defineConfig({
  server: {
    port: 5173,
    strictPort: true,
    headers: { "Access-Control-Allow-Origin": "*" },
    // The dashboard is reloaded by hand; the HMR client would try to reach Home
    // Assistant, not this server.
    hmr: false,
  },
  build: {
    // `npx vite build` writes one ES module into the integration, which serves it.
    outDir: "../custom_components/vtherm_auto_start_stop/www",
    emptyOutDir: true,
    lib: {
      entry: { "vtherm-auto-start-stop": "src/main.ts" },
      formats: ["es"],
      fileName: (_format, name) => `${name}.js`,
    },
    rollupOptions: {
      // The dashboard provides the SDK; bundling it would duplicate the registry.
      external: ["@vtherm/dashboard-sdk"],
      output: { chunkFileNames: "chunks/[name]-[hash].js" },
    },
  },
});
