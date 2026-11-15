import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

/** Runs the Vercel-style functions in /api during `vite dev`, so the visitor counter works locally. */
const devApi = (): Plugin => ({
  name: "dev-api",
  apply: "serve",
  configureServer(server) {
    server.middlewares.use("/api/visit", async (req, res) => {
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
        const mod = await server.ssrLoadModule("/api/visit.ts");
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
  // Make DATABASE_URL from .env.local available to the dev API (never exposed to the browser bundle).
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
