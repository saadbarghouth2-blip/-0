import path from "path"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"
import { inspectAttr } from 'kimi-plugin-inspect-react'

// https://vite.dev/config/
export default defineConfig(({ command, mode }) => {
  const isProd = mode === 'production' || command === 'build';
  return {
    base: '/',
    // A concurrent production build replaces media files while Windows holds them open.
    server: { watch: { ignored: ['**/dist/**'] } },
    plugins: [
      !isProd && inspectAttr(),
      react()
    ].filter(Boolean),
    build: {
      cssCodeSplit: true,
      assetsInlineLimit: 4096,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (!id.includes('node_modules')) {
              return;
            }

            if (id.includes('framer-motion')) {
              return 'motion-vendor';
            }

            if (id.includes('lucide-react')) {
              return 'icon-vendor';
            }

            return 'vendor';
          },
        },
      },
    },
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  };
});
