require("dotenv").config();
const { sanitizeEnvValue } = require("./utils/safeLog");

const jwtSecret = sanitizeEnvValue(process.env.JWT_SECRET);

if (!jwtSecret) {
  throw new Error("JWT_SECRET is required.");
}

const smtpPort = Number(sanitizeEnvValue(process.env.SMTP_PORT) || 587);

module.exports = {
  jwtSecret,
  mongoUri: sanitizeEnvValue(process.env.MONGO_URI),
  port: Number(sanitizeEnvValue(process.env.PORT) || 5000),
  clientUrl: sanitizeEnvValue(process.env.CLIENT_URL),
  adminEmail: sanitizeEnvValue(process.env.ADMIN_EMAIL),
  smtp: {
    host: sanitizeEnvValue(process.env.SMTP_HOST),
    port: Number.isFinite(smtpPort) ? smtpPort : 587,
    secure: (Number.isFinite(smtpPort) ? smtpPort : 587) === 465,
    user: sanitizeEnvValue(process.env.SMTP_USER),
    pass: sanitizeEnvValue(process.env.SMTP_PASS),
    from: sanitizeEnvValue(process.env.SMTP_FROM) || sanitizeEnvValue(process.env.SMTP_USER),
  },
};
