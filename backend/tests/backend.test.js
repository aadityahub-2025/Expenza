const { describe, it, before, after, beforeEach } = require("node:test");
const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const path = require("node:path");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");
const nodemailer = require("nodemailer");

const sentEmails = [];
const originalCreateTransport = nodemailer.createTransport;
nodemailer.createTransport = () => ({
  sendMail: async (mail) => {
    sentEmails.push(mail);
    return { messageId: "test-message-id" };
  },
});

process.env.VERCEL = "1";
process.env.JWT_SECRET = process.env.JWT_SECRET || "test-jwt-secret-key-for-ci";
process.env.CLIENT_URL = "https://custom-client.example.com/";
process.env.SMTP_HOST = "smtp.example.com";
process.env.SMTP_PORT = "587";
process.env.SMTP_USER = "sender@example.com";
process.env.SMTP_PASS = "app-password";
process.env.SMTP_FROM = "sender@example.com";
process.env.ADMIN_EMAIL = "admin@example.com";

const Otp = require("../models/Otp");
const User = require("../models/User");

let server;
let baseUrl;

const originalConnect = mongoose.connect;

const otpStore = new Map();
const userStore = new Map();

const origOtpFindOne = Otp.findOne;
const origOtpFindOneAndUpdate = Otp.findOneAndUpdate;
const origOtpDeleteOne = Otp.deleteOne;
const origUserFindOne = User.findOne;
const origUserCreate = User.create;
const origUserFindById = User.findById;

function makeOtpDoc(record) {
  return {
    ...record,
    save: async function () {
      otpStore.set(`${this.email}:${this.purpose}`, {
        email: this.email,
        purpose: this.purpose,
        otpHash: this.otpHash,
        expiresAt: this.expiresAt,
        attempts: this.attempts,
        lastSentAt: this.lastSentAt,
      });
      return this;
    },
    deleteOne: async function () {
      otpStore.delete(`${this.email}:${this.purpose}`);
    },
  };
}

describe("Expenza Backend Verification", () => {
  before(async () => {
    // Mock mongoose connection state & connect so /api middleware passes without external network
    Object.defineProperty(mongoose.connection, "readyState", {
      configurable: true,
      get: () => 1,
    });
    mongoose.connect = async () => mongoose.connection;

    Otp.findOne = async ({ email, purpose }) => {
      const rec = otpStore.get(`${email}:${purpose}`);
      return rec ? makeOtpDoc({ ...rec }) : null;
    };
    Otp.findOneAndUpdate = async ({ email, purpose }, update) => {
      const rec = {
        email,
        purpose,
        otpHash: update.otpHash,
        expiresAt: update.expiresAt,
        attempts: update.attempts,
        lastSentAt: update.lastSentAt,
      };
      otpStore.set(`${email}:${purpose}`, rec);
      return makeOtpDoc({ ...rec });
    };
    Otp.deleteOne = async ({ email, purpose }) => {
      otpStore.delete(`${email}:${purpose}`);
    };

    User.findOne = async ({ email }) => userStore.get(email) || null;
    User.create = async (data) => {
      const user = {
        _id: new mongoose.Types.ObjectId().toString(),
        ...data,
      };
      userStore.set(data.email, user);
      return user;
    };
    User.findById = (id) => ({
      select: async () => {
        for (const u of userStore.values()) {
          if (u._id === id) {
            const copy = { ...u };
            delete copy.password;
            return copy;
          }
        }
        return null;
      },
    });

    const app = require("../server");
    await new Promise((resolve) => {
      server = app.listen(0, "127.0.0.1", () => {
        baseUrl = `http://127.0.0.1:${server.address().port}`;
        resolve();
      });
    });
  });

  after(async () => {
    if (server) {
      await new Promise((resolve) => server.close(resolve));
    }
    nodemailer.createTransport = originalCreateTransport;
    mongoose.connect = originalConnect;
    Otp.findOne = origOtpFindOne;
    Otp.findOneAndUpdate = origOtpFindOneAndUpdate;
    Otp.deleteOne = origOtpDeleteOne;
    User.findOne = origUserFindOne;
    User.create = origUserCreate;
    User.findById = origUserFindById;
  });

  beforeEach(() => {
    sentEmails.length = 0;
    otpStore.clear();
    userStore.clear();
  });

  it("GET /health returns status ok", async () => {
    const res = await fetch(`${baseUrl}/health`);
    assert.equal(res.status, 200);
    assert.deepEqual(await res.json(), { status: "ok" });
  });

  it("CORS allows configured origins (with trailing slash normalization) and rejects unauthorized origins", async () => {
    const allowed = [
      "https://expenza-frontend.netlify.app",
      "https://expenza-frontend.netlify.app/",
      "https://custom-client.example.com",
      "http://localhost:5173",
      "http://127.0.0.1:5173",
    ];

    for (const origin of allowed) {
      const res = await fetch(`${baseUrl}/health`, {
        headers: { Origin: origin },
      });
      assert.equal(res.status, 200, `Expected 200 for ${origin}`);
      assert.equal(res.headers.get("access-control-allow-origin"), origin);
      assert.equal(res.headers.get("access-control-allow-credentials"), "true");
    }

    const blocked = await fetch(`${baseUrl}/health`, {
      headers: { Origin: "https://evil.example.com" },
    });
    assert.equal(blocked.status, 403);
    assert.deepEqual(await blocked.json(), {
      message: "Origin is not allowed by CORS.",
    });
  });

  it("JWT authMiddleware rejects missing/invalid tokens and accepts valid token", async () => {
    const noToken = await fetch(`${baseUrl}/api/auth/me`);
    assert.equal(noToken.status, 401);

    const badToken = await fetch(`${baseUrl}/api/auth/me`, {
      headers: { Authorization: "Bearer invalid.jwt.token" },
    });
    assert.equal(badToken.status, 401);

    const user = await User.create({
      name: "Test User",
      email: "me@example.com",
      password: "hashedpassword",
      monthly_income: 50000,
    });
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    const okRes = await fetch(`${baseUrl}/api/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    assert.equal(okRes.status, 200);
    const body = await okRes.json();
    assert.equal(body.email, "me@example.com");
    assert.equal(body.password, undefined);
  });

  it("database.js rejects when MONGO_URI is missing", async () => {
    const configPath = path.resolve(__dirname, "../config.js");
    const dbPath = path.resolve(__dirname, "../database.js");
    const prevConfig = require.cache[configPath];
    const prevDb = require.cache[dbPath];
    const prevReadyState = Object.getOwnPropertyDescriptor(
      mongoose.connection,
      "readyState"
    );

    try {
      delete require.cache[dbPath];
      require.cache[configPath] = {
        id: configPath,
        filename: configPath,
        loaded: true,
        exports: { jwtSecret: "secret", mongoUri: "", port: 5000 },
      };
      Object.defineProperty(mongoose.connection, "readyState", {
        configurable: true,
        get: () => 0,
      });

      const connectDBIsolated = require("../database");
      await assert.rejects(() => connectDBIsolated(), /MONGO_URI is required\./);
    } finally {
      delete require.cache[dbPath];
      if (prevConfig) require.cache[configPath] = prevConfig;
      if (prevDb) require.cache[dbPath] = prevDb;
      if (prevReadyState) {
        Object.defineProperty(mongoose.connection, "readyState", prevReadyState);
      }
    }
  });

  it("OTP register flow: send OTP, cooldown, reject wrong/expired OTP, verify and login", async () => {
    // 1. Send OTP for registration (with X-Forwarded-For to verify proxy trust)
    const sendRes = await fetch(`${baseUrl}/api/auth/send-otp`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Forwarded-For": "203.0.113.10",
      },
      body: JSON.stringify({
        name: "Aaditya",
        email: "aaditya@example.com",
        purpose: "register",
      }),
    });
    assert.equal(sendRes.status, 200);
    const sendData = await sendRes.json();
    assert.equal(sendData.retryAfterSeconds, 30);
    assert.equal(sentEmails.length, 2); // User + ADMIN_EMAIL
    const otpMatch = sentEmails[0].text.match(/\b(\d{6})\b/);
    assert.ok(otpMatch, "OTP email should contain 6-digit OTP");
    const otpCode = otpMatch[1];

    // 2. Cooldown blocks immediate resend
    const cooldownRes = await fetch(`${baseUrl}/api/auth/send-otp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Aaditya",
        email: "aaditya@example.com",
        purpose: "register",
      }),
    });
    assert.equal(cooldownRes.status, 429);

    // 3. Wrong OTP is rejected
    const wrongOtpRes = await fetch(`${baseUrl}/api/auth/verify-register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Aaditya",
        email: "aaditya@example.com",
        password: "Password123!",
        monthly_income: 60000,
        otp: "000000",
      }),
    });
    assert.equal(wrongOtpRes.status, 400);

    // 4. Correct OTP completes registration and issues JWT
    const verifyRes = await fetch(`${baseUrl}/api/auth/verify-register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Aaditya",
        email: "aaditya@example.com",
        password: "Password123!",
        monthly_income: 60000,
        otp: otpCode,
      }),
    });
    assert.equal(verifyRes.status, 201);
    const regBody = await verifyRes.json();
    assert.ok(regBody.token);
    assert.equal(regBody.user.email, "aaditya@example.com");

    // 5. Expired OTP is rejected
    otpStore.set("aaditya@example.com:login", {
      email: "aaditya@example.com",
      purpose: "login",
      otpHash: crypto.createHash("sha256").update("123456").digest("hex"),
      expiresAt: new Date(Date.now() - 1000),
      attempts: 0,
      lastSentAt: new Date(Date.now() - 60000),
    });
    const expiredRes = await fetch(`${baseUrl}/api/auth/verify-login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: "aaditya@example.com",
        password: "Password123!",
        otp: "123456",
      }),
    });
    assert.equal(expiredRes.status, 400);

    // 6. Resend works after cooldown elapsed and login verification succeeds
    sentEmails.length = 0;
    const resendLoginRes = await fetch(`${baseUrl}/api/auth/send-otp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: "aaditya@example.com",
        password: "Password123!",
        purpose: "login",
      }),
    });
    assert.equal(resendLoginRes.status, 200);
    const loginOtp = sentEmails[0].text.match(/\b(\d{6})\b/)[1];

    // Simulate cooldown passed and resend again
    const storedLoginOtp = otpStore.get("aaditya@example.com:login");
    storedLoginOtp.lastSentAt = new Date(Date.now() - 31000);
    sentEmails.length = 0;
    const secondLoginRes = await fetch(`${baseUrl}/api/auth/send-otp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: "aaditya@example.com",
        password: "Password123!",
        purpose: "login",
      }),
    });
    assert.equal(secondLoginRes.status, 200);
    const latestLoginOtp = sentEmails[0].text.match(/\b(\d{6})\b/)[1];
    assert.ok(latestLoginOtp);

    const verifyLoginRes = await fetch(`${baseUrl}/api/auth/verify-login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: "aaditya@example.com",
        password: "Password123!",
        otp: latestLoginOtp,
      }),
    });
    assert.equal(verifyLoginRes.status, 200);
    const loginBody = await verifyLoginRes.json();
    assert.ok(loginBody.token);
    assert.equal(loginBody.user.email, "aaditya@example.com");

    // Verify legacy password-only login/register remain disabled
    const legacyRes = await fetch(`${baseUrl}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({}),
    });
    assert.equal(legacyRes.status, 404);
  });

  it("normalizeMongoUri strips quotes/whitespace and encodes unencoded special chars in password", () => {
    const { normalizeMongoUri } = require("../database");
    const quoted = normalizeMongoUri('  "mongodb+srv://test_user:TEST_PASSWORD@cluster.example.mongodb.net/test"\n ');
    assert.equal(quoted, "mongodb+srv://test_user:TEST_PASSWORD@cluster.example.mongodb.net/test");

    const special = normalizeMongoUri("mongodb+srv://test_user:TEST@PASS#1@cluster.example.mongodb.net/test?retryWrites=true");
    assert.equal(special, "mongodb+srv://test_user:TEST%40PASS%231@cluster.example.mongodb.net/test?retryWrites=true");
  });

  it("safeLog redacts MongoDB credentials and Bearer tokens from error messages", () => {
    const { formatSafeError, sanitizeEnvValue } = require("../utils/safeLog");
    assert.equal(sanitizeEnvValue(" '587'\n "), "587");
    const formatted = formatSafeError("db_connect", new Error("Failed for mongodb+srv://test_user:TEST_PASSWORD@cluster.example.mongodb.net/test with Bearer test.jwt.token"));
    assert.equal(formatted.stage, "db_connect");
    assert.ok(!formatted.message.includes("TEST_PASSWORD"));
    assert.ok(!formatted.message.includes("test.jwt.token"));
    assert.ok(formatted.message.includes("mongodb+srv://***:***@cluster.example.mongodb.net/test"));
  });

  it("database.js reconnects if readyState drops to 0 after a prior connection", async () => {
    const configPath = path.resolve(__dirname, "../config.js");
    const dbPath = path.resolve(__dirname, "../database.js");
    const prevConfig = require.cache[configPath];
    const prevDb = require.cache[dbPath];
    const prevReadyState = Object.getOwnPropertyDescriptor(
      mongoose.connection,
      "readyState"
    );

    let state = 0;
    let connectCalls = 0;

    try {
      delete require.cache[dbPath];
      require.cache[configPath] = {
        id: configPath,
        filename: configPath,
        loaded: true,
        exports: {
          jwtSecret: "secret",
          mongoUri: "mongodb+srv://test_user:TEST_PASSWORD@cluster.example.mongodb.net/test",
          port: 5000,
        },
      };
      Object.defineProperty(mongoose.connection, "readyState", {
        configurable: true,
        get: () => state,
      });
      mongoose.connect = async () => {
        connectCalls += 1;
        state = 1;
        return mongoose.connection;
      };

      const connectDBIsolated = require("../database");
      await connectDBIsolated();
      assert.equal(connectCalls, 1);

      // Simulate serverless warm instance disconnect
      state = 0;
      await connectDBIsolated();
      assert.equal(connectCalls, 2);
    } finally {
      delete require.cache[dbPath];
      if (prevConfig) require.cache[configPath] = prevConfig;
      if (prevDb) require.cache[dbPath] = prevDb;
      if (prevReadyState) {
        Object.defineProperty(mongoose.connection, "readyState", prevReadyState);
      }
      mongoose.connect = async () => mongoose.connection;
    }
  });
});
