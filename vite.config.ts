import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import fs from "fs";

/** Runs the Vercel-style functions in /api during `vite dev`, so local pages can hit the same routes. */
const devApi = (): Plugin => ({
  name: "dev-api",
  apply: "serve",
  configureServer(server) {
    server.middlewares.use(async (req, res, next) => {
      const pathname = req.url?.split("?")[0] ?? "";
      if (!pathname.startsWith("/api/")) {
        next();
        return;
      }

      const name = pathname.slice("/api/".length);
      if (!/^[\w-]+$/.test(name)) {
        next();
        return;
      }

      const modulePath = `/api/${name}.ts`;
      if (!fs.existsSync(path.resolve(server.config.root, `.${modulePath}`))) {
        next();
        return;
      }

      const chunks: Buffer[] = [];
      for await (const chunk of req) chunks.push(chunk as Buffer);
      const raw = Buffer.concat(chunks).toString("utf8");
      let body: unknown = raw;
      try {
        body = raw ? JSON.parse(raw) : {};
      } catch {
        /* leave as string, handler copes */
      }

      const shimReq = Object.assign(req, { body });
      const shimRes = Object.assign(res, {
        status(code: number) {
          res.statusCode = code;
          return shimRes;
        },
        json(payload: unknown) {
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify(payload));
          return shimRes;
        },
      });

      try {
        const mod = await server.ssrLoadModule(modulePath);
        await mod.default(shimReq, shimRes);
      } catch (error) {
        console.error(error);
        res.statusCode = 500;
        res.end(JSON.stringify({ error: "Internal error" }));
      }
    });
  },
});

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Make DATABASE_URL / GITHUB_TOKEN from .env.local available to the dev API (never exposed to the browser bundle).
  Object.assign(process.env, loadEnv(mode, process.cwd(), ""));

  return {
    server: {
      host: "::",
      port: 8080,
      hmr: {
        overlay: false,
      },
    },
    plugins: [react(), devApi()],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  };
});
