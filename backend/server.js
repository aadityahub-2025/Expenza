const express = require("express");
const cors = require("cors");
const config = require("./config");
const connectDB = require("./database");
const authRoutes = require("./routes/auth");
const expenseRoutes = require("./routes/expenses");
const budgetRoutes = require("./routes/budgets");
const chatRoutes = require("./routes/chat");
const { logSafeError, sanitizeEnvValue } = require("./utils/safeLog");

const app = express();
app.set("trust proxy", 1);

const normalizeOrigin = (origin) =>
  String(origin || "").trim().replace(/\/+$/, "");

const envOrigins = String(config.clientUrl || sanitizeEnvValue(process.env.CLIENT_URL) || "")
  .split(",")
  .map(normalizeOrigin)
  .filter(Boolean);

const allowedOrigins = Array.from(
  new Set([
    ...envOrigins,
    "https://expenza-frontend.netlify.app",
    "http://localhost:5173",
    "http://127.0.0.1:5173",
  ].map(normalizeOrigin))
);

// Middleware
app.use(cors({
  origin: function (origin, callback) {
    if (!origin) {
      callback(null, true);
      return;
    }
    const normalizedOrigin = normalizeOrigin(origin);
    if (allowedOrigins.includes(normalizedOrigin)) {
      callback(null, true);
      return;
    }
    callback(new Error("Origin is not allowed by CORS."));
  },
  credentials: true,
}));
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/api", async (_req, _res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    error.stage = error.stage || "db_connect";
    next(error);
  }
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/expenses", expenseRoutes);
app.use("/api/budgets", budgetRoutes);
app.use("/api/chat", chatRoutes);

// Test Route
app.get("/", (req, res) => {
  res.send("Expenza API is running...");
});

// Global Error Handler
app.use((error, req, res, _next) => {
  if (error.message === "Origin is not allowed by CORS.") {
    return res.status(403).json({ message: error.message });
  }
  logSafeError(error.stage || "unhandled_api_error", error, {
    method: req.method,
    path: req.originalUrl,
  });
  return res.status(500).json({ message: "Internal server error." });
});

if (!process.env.VERCEL) {
  connectDB()
    .then(() => {
      app.listen(config.port, () => {
        console.log(`Server is running on port ${config.port}`);
      });
    })
    .catch((error) => {
      logSafeError("startup_db_connect", error);
      throw error;
    });
}

module.exports = app;
