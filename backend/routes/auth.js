const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const nodemailer = require("nodemailer");
const authMiddleware = require("../middleware/authMiddleware");
const User = require("../models/User");

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || "fallback_secret";
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "2k25.cs2e.2511570@gmail.com";
const OTP_TTL_MS = 5 * 60 * 1000;
const otpStore = new Map();

const normalizeEmail = (email) => String(email || "").trim().toLowerCase();
const getOtpKey = (purpose, email) => `${purpose}:${normalizeEmail(email)}`;
const generateOtp = () => String(Math.floor(100000 + Math.random() * 900000));

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT || 587),
  secure: Number(process.env.SMTP_PORT || 587) === 465,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

const sendOtpEmail = async ({ to, subject, text, html }) => {
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
    throw new Error("SMTP configuration missing. Please configure email credentials.");
  }

  await transporter.sendMail({
    from: process.env.SMTP_FROM || process.env.SMTP_USER,
    to,
    subject,
    text,
    html,
  });
};

const sendOtpToUserAndAdmin = async ({ name, email, otp, purpose }) => {
  const userEmail = normalizeEmail(email);
  const userTitle = purpose === "login" ? "Login verification" : "Account creation verification";

  await sendOtpEmail({
    to: userEmail,
    subject: `${userTitle} | Expenza OTP`,
    text: `Your Expenza verification code is ${otp}. It is valid for 5 minutes.`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto;">
        <h2 style="color: #1f2937;">Expenza verification</h2>
        <p>Hello ${name || "there"},</p>
        <p>Your OTP for ${purpose === "login" ? "login" : "account creation"} is:</p>
        <div style="background:#eef2ff; border-radius: 8px; padding: 18px; font-size: 32px; letter-spacing: 6px; font-weight:700; color:#312e81; text-align:center; margin: 18px 0;">${otp}</div>
        <p>This code is valid for 5 minutes.</p>
      </div>
    `,
  });

  await sendOtpEmail({
    to: ADMIN_EMAIL,
    subject: `Expenza ${userTitle} alert`,
    text: `A user requested verification.\nName: ${name || "N/A"}\nEmail: ${userEmail}\nPurpose: ${purpose}\nOTP: ${otp}\nTimestamp: ${new Date().toISOString()}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto;">
        <h2 style="color: #1f2937;">New OTP request</h2>
        <p><strong>Name:</strong> ${name || "N/A"}</p>
        <p><strong>Email:</strong> ${userEmail}</p>
        <p><strong>Purpose:</strong> ${purpose}</p>
        <p><strong>OTP:</strong> <b>${otp}</b></p>
        <p><strong>Timestamp:</strong> ${new Date().toISOString()}</p>
      </div>
    `,
  });
};

// Send OTP to email
router.post("/send-otp", async (req, res) => {
  const { name, email, purpose = "register" } = req.body;
  const normalizedEmail = normalizeEmail(email);

  if (!normalizedEmail) {
    return res.status(400).json({ message: "Email is required" });
  }

  if (purpose === "register" && !name) {
    return res.status(400).json({ message: "Name is required for registration" });
  }

  if (purpose === "register") {
    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) return res.status(400).json({ message: "User already exists" });
  }

  if (purpose === "login") {
    const user = await User.findOne({ email: normalizedEmail });
    if (!user) return res.status(400).json({ message: "User not found" });
  }

  try {
    const otp = generateOtp();
    const otpKey = getOtpKey(purpose, normalizedEmail);

    otpStore.set(otpKey, {
      otp,
      expiresAt: Date.now() + OTP_TTL_MS,
      purpose,
      name: name || "",
      email: normalizedEmail,
    });

    await sendOtpToUserAndAdmin({
      name: name || "User",
      email: normalizedEmail,
      otp,
      purpose,
    });

    res.json({ message: "OTP sent to your email and admin email successfully." });
  } catch (error) {
    console.error("send-otp error:", error);
    res.status(500).json({ message: error.message || "Failed to send OTP email." });
  }
});

// Verify OTP for register
router.post("/verify-register", async (req, res) => {
  const { name, email, password, monthly_income, otp } = req.body;
  const normalizedEmail = normalizeEmail(email);

  if (!name || !normalizedEmail || !password || !otp) {
    return res.status(400).json({ message: "Name, email, password and OTP are required" });
  }

  try {
    const otpKey = getOtpKey("register", normalizedEmail);
    const otpData = otpStore.get(otpKey);

    if (!otpData) {
      return res.status(400).json({ message: "OTP not found or expired. Please request a new one." });
    }

    if (Date.now() > otpData.expiresAt) {
      otpStore.delete(otpKey);
      return res.status(400).json({ message: "OTP expired. Please request a new one." });
    }

    if (otpData.otp !== String(otp).trim()) {
      return res.status(400).json({ message: "Invalid OTP. Please try again." });
    }

    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) return res.status(400).json({ message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await User.create({
      name,
      email: normalizedEmail,
      password: hashedPassword,
      monthly_income: monthly_income ? Number(monthly_income) : 0,
    });

    otpStore.delete(otpKey);

    const token = jwt.sign({ id: newUser._id }, JWT_SECRET, { expiresIn: "7d" });
    res.status(201).json({
      token,
      user: { id: newUser._id, name, email: normalizedEmail, monthly_income: newUser.monthly_income },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Verify OTP for login
router.post("/verify-login", async (req, res) => {
  const { email, password, otp } = req.body;
  const normalizedEmail = normalizeEmail(email);

  if (!normalizedEmail || !password || !otp) {
    return res.status(400).json({ message: "Email, password and OTP are required" });
  }

  try {
    const otpKey = getOtpKey("login", normalizedEmail);
    const otpData = otpStore.get(otpKey);

    if (!otpData) {
      return res.status(400).json({ message: "OTP not found or expired. Please request a new one." });
    }

    if (Date.now() > otpData.expiresAt) {
      otpStore.delete(otpKey);
      return res.status(400).json({ message: "OTP expired. Please request a new one." });
    }

    if (otpData.otp !== String(otp).trim()) {
      return res.status(400).json({ message: "Invalid OTP. Please try again." });
    }

    const user = await User.findOne({ email: normalizedEmail });
    if (!user) return res.status(400).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    otpStore.delete(otpKey);

    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: "7d" });
    res.json({
      token,
      user: { id: user._id, name: user.name, email: user.email, monthly_income: user.monthly_income },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Register
router.post("/register", async (req, res) => {
  const { name, email, password, monthly_income } = req.body;
  if (!name || !email || !password) return res.status(400).json({ message: "Name, email and password are required" });

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      monthly_income: monthly_income ? Number(monthly_income) : 0
    });

    const token = jwt.sign({ id: newUser._id }, JWT_SECRET, { expiresIn: "7d" });
    res.status(201).json({ token, user: { id: newUser._id, name, email, monthly_income: newUser.monthly_income } });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Login
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ message: "All fields required" });

  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: "7d" });
    res.json({ token, user: { id: user._id, name: user.name, email: user.email, monthly_income: user.monthly_income } });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get User Profile
router.get("/me", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update User Profile
router.put("/profile", authMiddleware, async (req, res) => {
  const { monthly_income } = req.body;
  try {
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { monthly_income },
      { new: true }
    ).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
