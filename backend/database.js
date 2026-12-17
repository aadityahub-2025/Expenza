const dns = require("dns");
const mongoose = require("mongoose");
const ConnectionString = require("mongodb-connection-string-url").default;
const config = require("./config");
const { logSafeError, sanitizeEnvValue } = require("./utils/safeLog");

let connectionPromise;
let isConnecting = false;

const extractSafeTarget = (uri) => {
  try {
    const parsed = new ConnectionString(uri);
    return {
      host: parsed.hosts.join(",") || "unknown",
      dbName: parsed.pathname ? parsed.pathname.replace(/^\//, "") || "(default)" : "(default)",
    };
  } catch {
    const match = uri.match(/@([^/?]+)(\/[^?]*)?/);
    return {
      host: match?.[1] || "unknown",
      dbName: match?.[2] ? match[2].replace(/^\//, "") || "(default)" : "(default)",
    };
  }
};

const normalizeMongoUri = (rawUri) => {
  const uri = sanitizeEnvValue(rawUri);
  if (!uri) {
    const err = new Error("MONGO_URI is required.");
    err.stage = "db_config";
    throw err;
  }
  if (!/^mongodb(\+srv)?:\/\//i.test(uri)) {
    const err = new Error("MONGO_URI must start with mongodb:// or mongodb+srv://.");
    err.name = "MongoParseError";
    err.stage = "db_parse";
    throw err;
  }

  try {
    new ConnectionString(uri);
    return uri;
  } catch (parseError) {
    // Recover from unencoded special characters (e.g. @, #, ?, /, :) in password
    const match = uri.match(/^(mongodb(?:\+srv)?:\/\/)([^:@]+):(.+)@([^/@]+(?:\/.*)?)$/i);
    if (match) {
      const [, scheme, rawUser, rawPass, rest] = match;
      if (!/<.*>/.test(rawPass)) {
        const encodedUri = `${scheme}${encodeURIComponent(rawUser)}:${encodeURIComponent(rawPass)}@${rest}`;
        try {
          new ConnectionString(encodedUri);
          return encodedUri;
        } catch {
          // Fall through to original MongoParseError
        }
      }
    }
    parseError.stage = "db_parse";
    throw parseError;
  }
};

const connectWithDnsFallback = async (uri, options) => {
  try {
    return await mongoose.connect(uri, options);
  } catch (error) {
    const isSrvLookupFailure =
      error?.code === "ECONNREFUSED" &&
      String(error?.syscall || "").toLowerCase().includes("querysrv");
    const servers = dns.getServers();
    const onlyLoopbackDns =
      servers.length > 0 &&
      servers.every((s) => s === "127.0.0.1" || s === "::1");

    if (isSrvLookupFailure && onlyLoopbackDns) {
      dns.setServers(["8.8.8.8", "1.1.1.1"]);
      return await mongoose.connect(uri, options);
    }
    throw error;
  }
};

const connectDB = () => {
  if (mongoose.connection.readyState === 1) {
    return Promise.resolve(mongoose.connection);
  }

  // Clear stale fulfilled promise if Mongoose disconnected between serverless invocations
  if (!isConnecting && (mongoose.connection.readyState === 0 || mongoose.connection.readyState === 3)) {
    connectionPromise = undefined;
  }

  let normalizedUri;
  let target = { host: "unknown", dbName: "unknown" };
  try {
    normalizedUri = normalizeMongoUri(config.mongoUri);
    target = extractSafeTarget(normalizedUri);
  } catch (error) {
    logSafeError(error.stage || "db_parse", error, target);
    return Promise.reject(error);
  }

  if (!connectionPromise) {
    isConnecting = true;
    connectionPromise = connectWithDnsFallback(normalizedUri, {
      serverSelectionTimeoutMS: 8000,
      connectTimeoutMS: 8000,
    })
      .then((conn) => {
        isConnecting = false;
        return conn;
      })
      .catch((error) => {
        isConnecting = false;
        connectionPromise = undefined;
        error.stage = error.stage || "db_connect";
        logSafeError(error.stage, error, {
          ...target,
          readyState: mongoose.connection.readyState,
        });
        throw error;
      });
  }
  return connectionPromise;
};

module.exports = connectDB;
module.exports.normalizeMongoUri = normalizeMongoUri;
