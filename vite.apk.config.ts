import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// Static (offline) build used to package the Android APK with Capacitor.
export default defineConfig({
  nitro: false,
  tanstackStart: {
    spa: { enabled: true, prerender: { outputPath: "/index.html", crawlLinks: false } },
  },
});
