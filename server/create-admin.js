import "dotenv/config";
import process from "node:process";
import bcrypt from "bcryptjs";
import mysql from "mysql2/promise";
import { read } from "read";

const pool = mysql.createPool({
  host: process.env.DB_HOST || "127.0.0.1",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || " ",
  database: process.env.DB_NAME || "dezora_erp",
  charset: "utf8mb4",
});

function ask(options) {
  return read(options);
}

try {
  const username = String(await ask({ prompt: "Admin username or email: " })).trim();
  const password = String(await ask({ prompt: "Admin password (minimum 12 characters): ", silent: true, replace: "*" }));
  if (!username || username.length > 80 || password.length < 12) {
    throw new Error("Username is required (maximum 80 characters) and password must be at least 12 characters.");
  }

  const [result] = await pool.execute(
    "INSERT INTO admin_users (username, password_hash) VALUES (?, ?)",
    [username, await bcrypt.hash(password, 12)],
  );
  console.log(`Admin account created with ID ${result.insertId}.`);
} catch (error) {
  if (error.code === "ER_DUP_ENTRY") console.error("That admin username already exists.");
  else console.error(error.message);
  process.exitCode = 1;
} finally {
  await pool.end();
}
