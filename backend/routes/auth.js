const express = require("express");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const jwt = require("jsonwebtoken");
const nodemailer = require("nodemailer");
const rateLimit = require("express-rate-limit");
const config = require("../config");
const authMiddleware = require("../middleware/authMiddleware");
const Otp = require("../models/Otp");
const User = require("../models/User");
const { logSafeError, sanitizeEnvValue } = require("../utils/safeLog");

const router = express.Router();
const OTP_TTL_MS = 5 * 60 * 1000;
const OTP_COOLDOWN_MS = 30 * 1000;
const MAX_ATTEMPTS = 5;

const normalizeEmail = (email) => String(email || "").trim().toLowerCase();
const escapeHtml = (value) =>
  String(value || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

const smtpHost = sanitizeEnvValue(process.env.SMTP_HOST) || config.smtp.host;
const smtpPort = Number(sanitizeEnvValue(process.env.SMTP_PORT) || config.smtp.port || 587);
const smtpUser = sanitizeEnvValue(process.env.SMTP_USER) || config.smtp.user;
const smtpPass = sanitizeEnvValue(process.env.SMTP_PASS) || config.smtp.pass;
const smtpFrom = sanitizeEnvValue(process.env.SMTP_FROM) || config.smtp.from || smtpUser;

const transporter = nodemailer.createTransport({
  host: smtpHost,
  port: Number.isFinite(smtpPort) ? smtpPort : 587,
  secure: (Number.isFinite(smtpPort) ? smtpPort : 587) === 465,
  connectionTimeout: 8000,
  greetingTimeout: 8000,
  socketTimeout: 10000,
  auth: {
    user: smtpUser,
    pass: smtpPass,
  },
});

router.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: "draft-8",
    legacyHeaders: false,
  })
);

const sendOtpEmail = async ({ to, subject, text, html }) => {
  const host = sanitizeEnvValue(process.env.SMTP_HOST) || smtpHost;
  const user = sanitizeEnvValue(process.env.SMTP_USER) || smtpUser;
  const pass = sanitizeEnvValue(process.env.SMTP_PASS) || smtpPass;
  const from = sanitizeEnvValue(process.env.SMTP_FROM) || smtpFrom || user;

  if (!host || !user || !pass) {
    const err = new Error("SMTP configuration is missing.");
    err.stage = "send_otp_smtp_config";
    throw err;
  }

  try {
    await transporter.sendMail({
      from,
      to,
      subject,
      text,
      html,
    });
  } catch (error) {
    error.stage = "send_otp_smtp";
    throw error;
  }
};

const sendOtpToUserAndAdmin = async ({ name, email, otp, purpose }) => {
  const title = purpose === "login" ? "Login verification" : "Account creation verification";
  const safeName = escapeHtml(name || "there");
  const safeEmail = escapeHtml(email);

  await sendOtpEmail({
    to: email,
    subject: `${title} | Expenza OTP`,
    text: `Your Expenza verification code is ${otp}. It is valid for 5 minutes.`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto;">
        <h2 style="color: #1f2937;">Expenza verification</h2>
        <p>Hello ${safeName},</p>
        <p>Your OTP for ${purpose === "login" ? "login" : "account creation"} is:</p>
        <div style="background:#eef2ff; border-radius: 8px; padding: 18px; font-size: 32px; letter-spacing: 6px; font-weight:700; color:#312e81; text-align:center; margin: 18px 0;">${otp}</div>
        <p>This code is valid for 5 minutes.</p>
      </div>
    `,
  });

  const adminEmail = sanitizeEnvValue(process.env.ADMIN_EMAIL) || config.adminEmail;
  if (adminEmail) {
    try {
      await sendOtpEmail({
        to: adminEmail,
        subject: `Expenza ${title} alert`,
        text: `A user requested verification.\nName: ${name || "N/A"}\nEmail: ${email}\nPurpose: ${purpose}\nOTP: ${otp}\nTimestamp: ${new Date().toISOString()}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto;">
            <h2 style="color: #1f2937;">New OTP request</h2>
            <p><strong>Name:</strong> ${safeName}</p>
            <p><strong>Email:</strong> ${safeEmail}</p>
            <p><strong>Purpose:</strong> ${escapeHtml(purpose)}</p>
            <p><strong>OTP:</strong> <b>${otp}</b></p>
            <p><strong>Timestamp:</strong> ${new Date().toISOString()}</p>
          </div>
        `,
      });
    } catch (adminErr) {
      // Do not fail user registration/login if optional admin alert fails
      logSafeError("send_otp_admin_alert", adminErr);
    }
  }
};

const hashOtp = (otp) =>
  crypto.createHash("sha256").update(String(otp)).digest("hex");

const issueOtp = async ({ email, purpose, name }) => {
  const existing = await Otp.findOne({ email, purpose });
  const now = Date.now();

  if (existing && existing.lastSentAt && now - existing.lastSentAt.getTime() < OTP_COOLDOWN_MS) {
    const retryAfterSeconds = Math.ceil(
      (OTP_COOLDOWN_MS - (now - existing.lastSentAt.getTime())) / 1000
    );
    const error = new Error("Please wait before requesting another OTP.");
    error.status = 429;
    error.retryAfterSeconds = retryAfterSeconds;
    throw error;
  }

  const otp = String(crypto.randomInt(100000, 1000000));
  const expiresAt = new Date(now + OTP_TTL_MS);

  await Otp.findOneAndUpdate(
    { email, purpose },
    {
      email,
      purpose,
      otpHash: hashOtp(otp),
      expiresAt,
      attempts: 0,
      lastSentAt: new Date(now),
    },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );

  try {
    await sendOtpToUserAndAdmin({ name, email, otp, purpose });
  } catch (error) {
    await Otp.deleteOne({ email, purpose }).catch(() => {});
    throw error;
  }

  return 30;
};

const verifyOtp = async ({ email, purpose, otp }) => {
  const normalizedOtp = String(otp || "").trim();
  const otpRecord = await Otp.findOne({ email, purpose });

  if (!otpRecord || otpRecord.expiresAt <= new Date()) {
    if (otpRecord) await otpRecord.deleteOne();
    const error = new Error("OTP not found or expired. Please request a new one.");
    error.status = 400;
    throw error;
  }

  if (otpRecord.attempts >= MAX_ATTEMPTS) {
    await otpRecord.deleteOne();
    const error = new Error("OTP attempts exceeded. Please request a new one.");
    error.status = 400;
    throw error;
  }

  if (otpRecord.otpHash !== hashOtp(normalizedOtp)) {
    otpRecord.attempts += 1;
    if (otpRecord.attempts >= MAX_ATTEMPTS) {
      await otpRecord.deleteOne();
    } else {
      await otpRecord.save();
    }
    const error = new Error(
      otpRecord.attempts >= MAX_ATTEMPTS
        ? "OTP attempts exceeded. Please request a new one."
        : "Invalid OTP. Please try again."
    );
    error.status = 400;
    throw error;
  }

  await otpRecord.deleteOne();
};

router.post("/send-otp", async (req, res) => {
  const { name, email, password, purpose = "register" } = req.body || {};
  const normalizedEmail = normalizeEmail(email);

  if (!["login", "register"].includes(purpose)) {
    return res.status(400).json({ message: "Invalid OTP purpose." });
  }
  if (!normalizedEmail) {
    return res.status(400).json({ message: "Email is required." });
  }

  try {
    if (purpose === "register") {
      if (!String(name || "").trim()) {
        return res.status(400).json({ message: "Name is required for registration." });
      }
      if (await User.findOne({ email: normalizedEmail })) {
        return res.status(400).json({ message: "User already exists." });
      }
    } else {
      if (!password) {
        return res.status(400).json({ message: "Invalid credentials." });
      }
      const user = await User.findOne({ email: normalizedEmail });
      if (!user || !(await bcrypt.compare(password, user.password))) {
        return res.status(400).json({ message: "Invalid credentials." });
      }
    }

    const retryAfterSeconds = await issueOtp({
      email: normalizedEmail,
      purpose,
      name: name || "User",
    });
    return res.json({
      message: "OTP sent successfully.",
      retryAfterSeconds,
    });
  } catch (error) {
    if (error.status === 429) {
      res.set("Retry-After", String(error.retryAfterSeconds));
      return res.status(429).json({
        message: error.message,
        retryAfterSeconds: error.retryAfterSeconds,
      });
    }
    logSafeError(error.stage || "send_otp_db", error, { purpose });
    return res.status(500).json({ message: "Failed to send OTP email." });
  }
});

router.post("/verify-register", async (req, res) => {
  const { name, email, password, monthly_income, otp } = req.body || {};
  const normalizedEmail = normalizeEmail(email);
  const normalizedName = String(name || "").trim();
  const income = monthly_income === "" || monthly_income == null ? 0 : Number(monthly_income);

  if (!normalizedName || !normalizedEmail || !password || !String(otp || "").trim()) {
    return res.status(400).json({ message: "Name, email, password and OTP are required." });
  }
  if (!Number.isFinite(income) || income < 0) {
    return res.status(400).json({ message: "Monthly income must be a finite number greater than or equal to zero." });
  }

  try {
    await verifyOtp({ email: normalizedEmail, purpose: "register", otp });
    if (await User.findOne({ email: normalizedEmail })) {
      return res.status(400).json({ message: "User already exists." });
    }

    const newUser = await User.create({
      name: normalizedName,
      email: normalizedEmail,
      password: await bcrypt.hash(password, 10),
      monthly_income: income,
    });
    const token = jwt.sign({ id: newUser._id }, config.jwtSecret, { expiresIn: "7d" });
    return res.status(201).json({
      token,
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        monthly_income: newUser.monthly_income,
      },
    });
  } catch (error) {
    if (error.status) return res.status(error.status).json({ message: error.message });
    logSafeError("verify_register", error);
    return res.status(500).json({ message: "Failed to create account." });
  }
});

router.post("/verify-login", async (req, res) => {
  const { email, password, otp } = req.body || {};
  const normalizedEmail = normalizeEmail(email);

  if (!normalizedEmail || !password || !String(otp || "").trim()) {
    return res.status(400).json({ message: "Email, password and OTP are required." });
  }

  try {
    const user = await User.findOne({ email: normalizedEmail });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(400).json({ message: "Invalid credentials." });
    }

    await verifyOtp({ email: normalizedEmail, purpose: "login", otp });
    const token = jwt.sign({ id: user._id }, config.jwtSecret, { expiresIn: "7d" });
    return res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        monthly_income: user.monthly_income,
      },
    });
  } catch (error) {
    if (error.status) return res.status(error.status).json({ message: error.message });
    logSafeError("verify_login", error);
    return res.status(500).json({ message: "Failed to sign in." });
  }
});

router.post(["/register", "/login"], (_req, res) => {
  res.status(404).json({ message: "Use the OTP authentication endpoints." });
});

router.get("/me", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    if (!user) return res.status(404).json({ message: "User not found." });
    return res.json(user);
  } catch (error) {
    logSafeError("auth_me", error);
    return res.status(500).json({ message: "Failed to load profile." });
  }
});

router.put("/profile", authMiddleware, async (req, res) => {
  const income = Number((req.body || {}).monthly_income);
  if (!Number.isFinite(income) || income < 0) {
    return res.status(400).json({ message: "Monthly income must be a finite number greater than or equal to zero." });
  }

  try {
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { monthly_income: income },
      { new: true, runValidators: true }
    ).select("-password");
    if (!user) return res.status(404).json({ message: "User not found." });
    return res.json(user);
  } catch (error) {
    logSafeError("auth_profile_update", error);
    return res.status(500).json({ message: "Failed to update profile." });
  }
});

module.exports = router;
