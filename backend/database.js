const mongoose = require("mongoose");
const config = require("./config");

let connectionPromise;

const connectDB = () => {
  if (mongoose.connection.readyState === 1) {
    return Promise.resolve(mongoose.connection);
  }
  if (!config.mongoUri) {
    return Promise.reject(new Error("MONGO_URI is required."));
  }
  if (!connectionPromise) {
    connectionPromise = mongoose.connect(config.mongoUri).catch((error) => {
      connectionPromise = undefined;
      throw error;
    });
  }
  return connectionPromise;
};

module.exports = connectDB;
