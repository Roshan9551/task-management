import dotenv from "dotenv";
dotenv.config();
const config = {
  port: process.env.PORT || 5000,
  mongodb: {
    url: process.env.MONGODB_URI,
  },
  api: {
    prefix: "/api",
  },
  cors: process.env.CORS_ORIGIN || "*",
  credentials: true,
  secret_key: process.env.SECRET_KEY
};

export default config;
