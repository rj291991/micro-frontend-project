import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { federation } from "@module-federation/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "checkout_app",
      exposes: {
        "./Checkout": "./src/Checkout.jsx",
      },
      remotes: {
        host: {
          type: "module",
          name: "host_app",
          entry: "http://localhost:5000/remoteEntry.js",
        },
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
        "react-router-dom": {
          singleton: true,
        },
      },
      dev: { remoteHmr: true },
      dts: false,
    }),
  ],
  server: {
    port: 5004,
    strictPort: true,
    origin: "http://localhost:5004",
  },
  build: {
    target: "esnext",
  },
});
