import dotenv from "dotenv";
import path from "path";
import fs from "fs";

// Load root .env if it exists
dotenv.config();

// Load backend .env if it exists
const backendEnvPath = path.resolve(process.cwd(), "backend", ".env");
if (fs.existsSync(backendEnvPath)) {
  dotenv.config({ path: backendEnvPath });
}

import express from "express";
import cookieParser from "cookie-parser";
import { createServer as createViteServer } from "vite";
import apiRouter from "./routes/api";
import {
  connectDatabase,
  getMongooseConnectionState,
} from "./database/connect";
import {
  corsMiddleware,
  apiRateLimiter,
  mongoSanitizeMiddleware,
  xssProtectionMiddleware,
  expressHelmet,
  parameterPollutionProtection,
} from "./middleware/securityMiddleware";
import { csrfProtection } from "./middleware/csrfMiddleware";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Trust proxy for secure behind-the-scenes header routing behind Nginx reverse proxy
  app.set("trust proxy", 1);

  // Initialize Mongoose MongoDB connection
  await connectDatabase();

  // Helmet secure headers (with inline script relaxation for smooth Vite development)
  app.use(expressHelmet);

  // Parse Cookie payload headers
  app.use(cookieParser());

  // Enable JSON request body parsing
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Prevent HTTP Parameter Pollution
  app.use(parameterPollutionProtection);

  // Clean inputs against XSS and NoSQL injections
  app.use(mongoSanitizeMiddleware);
  app.use(xssProtectionMiddleware);

  // Configure CORS Policies
  app.use(corsMiddleware);

  // Serve static document/photo uploads
  app.use("/uploads", express.static(path.resolve(process.cwd(), "uploads")));

  // General request logging middleware for debugging API and Vite routes
  app.use((req, res, next) => {
    console.log(`[Request-Logger] ${req.method} ${req.url}`);
    next();
  });

  // Apply API requests rate limiter
  app.use("/api", apiRateLimiter);

  // Double submit pattern CSRF protection on mutation routes
  app.use(csrfProtection);

  // Mount simulated & Mongoose Mongo routes on /api
  app.use("/api", apiRouter);

  // Health endpoint checks
  app.get("/api/health", (req, res) => {
    res.json({
      status: "ok",
      database: getMongooseConnectionState() ? "mongoose" : "simulated_local",
      rateLimiting: "active",
      csrfDefense: "enabled",
      xssDefense: "enabled",
      nosqlDefense: "enabled",
    });
  });

  // Setup Vite development environment or production static assets distribution
  if (process.env.NODE_ENV !== "production") {
    console.log(
      "[Server] Configuring Vite live compilation middleware for frontend...",
    );
    const vite = await createViteServer({
      server: { middlewareMode: true },
      root: path.resolve(process.cwd(), "frontend"),
      configFile: path.resolve(process.cwd(), "vite.config.js"),
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("[Server] Configuring production file server distribution...");
    const distPath = path.resolve(process.cwd(), "dist");
    // Serve production built frontend bundles
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Rent2Buy API-Server] Running smoothly on port ${PORT}`);
  });
}

startServer().catch((error) => {
  console.error("[Runtime-Engine] Fatal start error encountered:", error);
});
