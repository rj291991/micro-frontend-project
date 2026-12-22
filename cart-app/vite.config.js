import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { federation } from "@module-federation/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "cart_app",
      filename: "remoteEntry.js",
      exposes: {
        "./Cart": "./src/Cart.jsx",
      },
      shared: {
        react: {
          singleton: true,
          requiredVersion: "^19.3.1",
        },
        "react-dom": {
          singleton: true,
          requiredVersion: "^19.3.1",
        },
        "react-redux": {
          singleton: true,
        },
      },
      dev: {
        remoteHmr: true,
      },
      dts: false,
    }),
  ],
  server: {
    port: 5003,
    strictPort: true,
    origin: "http://localhost:5003",
  },
  build: {
    target: "esnext",
  },
});
