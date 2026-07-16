import dotenv from "dotenv";
import fs from "fs";
import path from "path";

const rootDir = path.resolve();
const envPath = path.join(rootDir, ".env");
const exampleEnvPath = path.join(rootDir, ".env.example");

const result = dotenv.config({ path: envPath });
if (result.error && fs.existsSync(exampleEnvPath)) {
  console.warn("backend/.env not found. Loading backend/.env.example for local development.");
  dotenv.config({ path: exampleEnvPath });
}

export const ENV = {
  PORT: process.env.PORT,
  MONGO_URI: process.env.MONGO_URI,
  JWT_SECRET: process.env.JWT_SECRET,
  NODE_ENV: process.env.NODE_ENV,
  CLIENT_URL: process.env.CLIENT_URL,
  RESEND_API_KEY: process.env.RESEND_API_KEY,
  EMAIL_FROM: process.env.EMAIL_FROM,
  EMAIL_FROM_NAME: process.env.EMAIL_FROM_NAME,
  CLOUDINARY_CLOUD_NAME: process.env.CLOUDINARY_CLOUD_NAME,
  CLOUDINARY_API_KEY: process.env.CLOUDINARY_API_KEY,
  CLOUDINARY_API_SECRET: process.env.CLOUDINARY_API_SECRET,
  ARCJET_KEY: process.env.ARCJET_KEY,
  ARCJET_ENV: process.env.ARCJET_ENV,
};
