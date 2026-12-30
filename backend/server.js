import path from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";
import express from "express";
import { getAllowedOrigins } from "./config/origins.js";
import { getOpenAIClient, getOpenAIModel } from "./config/openai.js";
import chatRoutes from "./routes/chatRoutes.js";
import { createCorsMiddleware } from "./middleware/cors.js";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, ".env"), quiet: true });

const app = express();
const isProduction = process.env.NODE_ENV === "production";

app.disable("x-powered-by");

// Behind a single hosting proxy (Render, Railway, Fly, etc.) req.ip needs the
// proxy hop trusted for per-IP rate limiting. Override with TRUST_PROXY.
const trustProxy = process.env.TRUST_PROXY?.trim();
if (trustProxy) {
  if (/^\d+$/.test(trustProxy)) app.set("trust proxy", Number(trustProxy));
  else if (trustProxy === "true") app.set("trust proxy", true);
  else if (trustProxy === "false") app.set("trust proxy", false);
  else app.set("trust proxy", trustProxy);
} else if (isProduction) {
  app.set("trust proxy", 1);
}

app.use(createCorsMiddleware(getAllowedOrigins()));
app.use(express.json({ limit: "64kb" }));

function healthCheck(_req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.status(200).json({
    status: "ok",
    service: "the-ras-chat-backend",
  });
}

app.get("/health", healthCheck);
app.get("/api/health", healthCheck);
app.use("/api/chat", chatRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

const parsedPort = Number.parseInt(process.env.PORT || "5000", 10);
const port =
  Number.isInteger(parsedPort) && parsedPort > 0 && parsedPort <= 65535
    ? parsedPort
    : 5000;

try {
  // Fail fast at startup if required OpenAI configuration is missing.
  getOpenAIModel();
  getOpenAIClient();
} catch (error) {
  console.error(`[startup] ${error.message}`);
  process.exit(1);
}

app.listen(port, () => {
  console.log(`[chat-backend] listening on port ${port}`);
});
