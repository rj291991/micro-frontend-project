import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
// import federation from '@originjs/vite-plugin-federation';
import { federation } from "@module-federation/vite";

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "header_app",
      filename: "remoteEntry.js",
      exposes: {
        "./Header": "./src/Header.jsx",
      },
      // remotes: {
      //   host: {
      //     type: "module",
      //     name: "host_app",
      //     entry: "http://localhost:5000/remoteEntry.js",
      //   },
      // },
      // shared: ['react', 'react-dom'],
      shared: {
        react: {
          singleton: true,
          // requiredVersion: "^18.0.0",
          requiredVersion: "^19.3.1",
          strictVersion: true,
        },
        "react-dom": {
          singleton: true,
          requiredVersion: "^19.3.1",
        },
      },
      dev: {
        remoteHmr: true,
      },
      dts: false,
    }),
  ],

  server: {
    port: 5001,
    strictPort: true,
    // origin: "http://localhost:5001",
  },

  // preview: {
  //   port: 5001,
  //   strictPort: true,
  // },

  build: {
    target: "esnext",
  },
});
