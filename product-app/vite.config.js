import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { federation } from "@module-federation/vite";

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "product_app",
      filename: "remoteEntry.js",
      exposes: {
        "./Product": "./src/Product.jsx",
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
      },
      dev: {
        remoteHmr: true,
      },
      dts: false,
    }),
  ],
  server: {
    port: 5002,
    strictPort: true,
    origin: "http://localhost:5002",
  },
  build: {
    target: "esnext",
  },
});
