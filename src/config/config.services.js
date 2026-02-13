import path from "path";
import dotenv from "dotenv";
dotenv.config({
  path: path.resolve("src/config/.env"),
});
export default {
  db: {
    name: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    host: process.env.DB_HOST,
    dialect: process.env.DB_DIALECT,
    uri: process.env.DB_URI,
  },
  port: {
    port: process.env.DB_PORT,
  },
  jwt: {
    key: process.env.JWT_SECRET,
    expires: process.env.JWT_EXPIRES_IN,
    
  },
  encryption: {
    secret: process.env.ENCRYPTION_SECRET,
    ivLength: process.env.IV_LENGTH
  },
};
