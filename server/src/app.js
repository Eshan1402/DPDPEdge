import express from "express";
import helmet from "helmet";
import path from "node:path";
import { fileURLToPath } from "node:url";
import mongoose from "mongoose";
import { enquiries, rightsRequests } from "./routes/enquiries.js";

const clientDist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../client/dist");

export function createApp() {
  const app = express();
  // Trust X-Forwarded-For only when a real proxy sits in front (TRUST_PROXY = number of hops).
  // Trusting it without one lets anyone fake their IP and bypass the rate limit.
  app.set("trust proxy", Number(process.env.TRUST_PROXY) || false);
  // No upgrade-insecure-requests: it blanks the site when served over plain HTTP (e.g. http://IP:8080). Assets are same-origin, so HTTPS sites lose nothing.
  app.use(helmet({ contentSecurityPolicy: { directives: { upgradeInsecureRequests: null } } }));
  app.use(express.json({ limit: "10kb" }));

  app.get("/api/health", (_req, res) => res.json({ ok: true, db: mongoose.connection.readyState === 1 }));
  app.use("/api/enquiries", enquiries);
  app.use("/api/rights-requests", rightsRequests);
  app.use("/api", (_req, res) => res.status(404).json({ error: "Not found" }));

  // In production the API also serves the built React app, with client-side routing fallback
  if (process.env.NODE_ENV === "production") {
    app.use(express.static(clientDist, { maxAge: "7d", index: false }));
    app.get("/{*splat}", (_req, res) => res.sendFile(path.join(clientDist, "index.html")));
  }

  app.use((err, _req, res, _next) => {
    if (err.type === "entity.parse.failed") return res.status(400).json({ error: "Invalid JSON." });
    console.error(err);
    res.status(500).json({ error: "Something went wrong. Please email info@fbglobal.in." });
  });
  return app;
}
