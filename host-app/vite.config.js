import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
// import federation from '@originjs/vite-plugin-federation';
import { federation } from "@module-federation/vite";

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "host_app",
      exposes: {
        "./cartSlice": "./src/store/cartSlice.js",
        "./authSlice": "./src/store/authSlice.js",
      },
      filename: "remoteEntry.js",
      remotes: {
        header: {
          type: "module",
          name: "header_app",
          entry: "http://localhost:5001/remoteEntry.js",
        },
        product: {
          type: "module",
          name: "product_app",
          entry: "http://localhost:5002/remoteEntry.js",
        },
        cart: {
          type: "module",
          name: "cart_app",
          entry: "http://localhost:5003/remoteEntry.js",
        },
        checkout: {
          type: "module",
          name: "checkout_app",
          entry: "http://localhost:5004/remoteEntry.js",
        },
      },
      // shared: ["react", "react-dom"],
      shared: {
        react: {
          singleton: true,
          requiredVersion: "^19.3.1",
          strictVersion: true,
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
      dev: {
        remoteHmr: true,
      },
      dts: false,
    }),
  ],
  server: {
    port: 5000,
    strictPort: true,
    origin: "http://localhost:5000",
  },
  build: {
    target: "esnext",
  },
});
