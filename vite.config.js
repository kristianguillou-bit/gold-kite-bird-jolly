import { defineConfig } from "vite";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  server: { host: "127.0.0.1" },
  preview: { host: "127.0.0.1" },
  build: {
    rollupOptions: {
      input: {
        main: resolve(root, "index.html"),
        privacy: resolve(root, "privacy.html"),
        terms: resolve(root, "terms.html"),
        cookies: resolve(root, "cookies.html"),
        "work/infinity-gardens": resolve(root, "work/infinity-gardens.html"),
        "work/the-join": resolve(root, "work/the-join.html"),
        "work/the-week": resolve(root, "work/the-week.html"),
        "projects/bookkeeping-to-bookkeeping": resolve(root, "projects/bookkeeping-to-bookkeeping.html"),
        "projects/timesheets-to-payroll": resolve(root, "projects/timesheets-to-payroll.html"),
        "projects/personal-administration": resolve(root, "projects/personal-administration.html"),
        "projects/ancestry": resolve(root, "projects/ancestry.html"),
      },
    },
  },
  plugins: [
    {
      name: "legal-routes",
      configureServer(server) {
        server.middlewares.use((req, _res, next) => {
          const path = req.url?.split("?")[0];
          if (path === "/privacy" || path === "/privacy/") req.url = "/privacy.html";
          if (path === "/terms" || path === "/terms/") req.url = "/terms.html";
          if (path === "/cookies" || path === "/cookies/") req.url = "/cookies.html";
          if (path && /^\/(work|projects)\/[a-z-]+\/?$/.test(path)) req.url = path.replace(/\/$/, "") + ".html";
          next();
        });
      },
    },
  ],
});
