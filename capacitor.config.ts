import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.alnayad.center",
  appName: "سنتر النياد",
  webDir: "dist/client",
  android: {
    allowMixedContent: true,
  },
  server: {
    androidScheme: "https",
    errorPath: "index.html",
  },
};

export default config;
