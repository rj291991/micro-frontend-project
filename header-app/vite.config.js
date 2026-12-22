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
          singleton: true, //Host mein BrowserRouter configure hoga aur Header MFE mein Link aur NavLink use honge. Dono ko same Router context access karna hai.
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
  build: {
    target: "esnext",
  },
});
