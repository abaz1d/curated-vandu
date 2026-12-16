import path from "node:path";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

const CONTAINER_ASSET_PREFIX = "container:///mnt/data/src/assets/";

function resolveContainerAssets(): Plugin {
  const assetsDir = path.resolve(__dirname, "../Website/assets");
  return {
    name: "resolve-container-assets",
    enforce: "pre",
    transform(code, id) {
      const cleanId = id.split("?")[0];
      if (cleanId.endsWith("/old/Website/App.tsx") && code.includes(CONTAINER_ASSET_PREFIX)) {
        return {
          code: code.replaceAll(CONTAINER_ASSET_PREFIX, `${assetsDir}/`),
          map: null,
        };
      }
      return null;
    },
    resolveId(id) {
      if (id.startsWith(CONTAINER_ASSET_PREFIX)) {
        return path.join(assetsDir, id.slice(CONTAINER_ASSET_PREFIX.length));
      }
      return null;
    },
  };
}

export default defineConfig({
  base: process.env.VITE_BASE_PATH || "/curated-vandu/old/",
  plugins: [resolveContainerAssets(), react()],
  css: {
    postcss: __dirname,
  },
  resolve: {
    alias: {
      react: path.resolve(__dirname, "node_modules/react"),
      "react-dom": path.resolve(__dirname, "node_modules/react-dom"),
      "lucide-react": path.resolve(__dirname, "node_modules/lucide-react"),
    },
  },
  server: {
    fs: {
      allow: [".."],
    },
  },
});
