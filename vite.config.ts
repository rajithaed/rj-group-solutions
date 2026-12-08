import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { serviceOfferings } from "./src/lib/service-offerings";

const basePath = process.env["PAGES_BASE_PATH"]?.replace(/\/+$/, "") || "";

export default defineConfig({
  base: `${basePath}/`,
  plugins: [
    tailwindcss(),
    tanstackStart({
      server: { entry: "server" },
      router: { basepath: basePath || "/" },
      pages: [
        ...serviceOfferings.map(({ slug }) => ({ path: "/services/" + slug })),
        { path: "/services/data" },
        { path: "/services/it-consultancy" },
      ],
      prerender: { enabled: true, failOnError: true, crawlLinks: false },
    }),
    react(),
  ],
  resolve: {
    tsconfigPaths: true,
    dedupe: ["react", "react-dom", "@tanstack/react-router", "@tanstack/react-query"],
  },
});
