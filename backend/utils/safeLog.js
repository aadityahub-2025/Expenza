const sanitizeEnvValue = (value) => {
  if (value === undefined || value === null) return "";
  let cleaned = String(value).trim();
  if (
    (cleaned.startsWith('"') && cleaned.endsWith('"')) ||
    (cleaned.startsWith("'") && cleaned.endsWith("'"))
  ) {
    cleaned = cleaned.slice(1, -1).trim();
  }
  return cleaned;
};

const redactSecrets = (text) =>
  String(text || "")
    .replace(/(mongodb(?:\+srv)?:\/\/)[^@\s]+@/gi, "$1***:***@")
    .replace(/Bearer\s+[A-Za-z0-9\-._~+/]+=*/gi, "Bearer ***");

const formatSafeError = (stage, error, extra = {}) => ({
  stage,
  name: error?.name || "Error",
  code: error?.code ?? undefined,
  codeName: error?.codeName ?? undefined,
  responseCode: error?.responseCode ?? undefined,
  command: error?.command ?? undefined,
  message: redactSecrets(error?.message || "Unknown error"),
  ...extra,
});

const logSafeError = (stage, error, extra = {}) => {
  console.error(JSON.stringify(formatSafeError(stage, error, extra)));
};

module.exports = {
  sanitizeEnvValue,
  redactSecrets,
  formatSafeError,
  logSafeError,
};
