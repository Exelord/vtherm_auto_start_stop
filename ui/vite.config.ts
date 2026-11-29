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
      // Nothing in the page defines an import map, so a bare `@vtherm/dashboard-sdk`
      // specifier cannot be resolved by the browser and the module would fail to
      // import. The SDK is therefore bundled. It is stateless: it only types the
      // definition and, at registration time, reads the registry that the
      // dashboard puts on `globalThis`, so a second copy cannot diverge from it.
      output: { chunkFileNames: "chunks/[name]-[hash].js" },
    },
  },
});
