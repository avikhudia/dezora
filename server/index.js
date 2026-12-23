import "dotenv/config";
import crypto from "node:crypto";
import { Buffer } from "node:buffer";
import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";
import express from "express";
import session from "express-session";
import bcrypt from "bcryptjs";
import mysql from "mysql2/promise";
import { createPublicMailRouter } from "./siteMail.js";
import {
  isAdminPath,
  isPublicHtmlPath,
  normalizePathname,
  redirectDestination,
} from "../src/siteMeta.js";

const app = express();
const port = Number(process.env.PORT || process.env.API_PORT || 3001);
const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const clientDist = path.join(projectRoot, "dist");

if (process.env.NODE_ENV === "production" && !process.env.SESSION_SECRET) {
  throw new Error("SESSION_SECRET must be set in production.");
}

const pool = mysql.createPool({
  host: process.env.DB_HOST || "127.0.0.1",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "dezora_erp",
  waitForConnections: true,
  connectionLimit: 10,
  charset: "UTF8MB4_UNICODE_CI",
  dateStrings: true,
});

app.disable("x-powered-by");
if (process.env.NODE_ENV === "production") app.set("trust proxy", 1);
app.use((req, res, next) => {
  res.set({
    "X-Frame-Options": "SAMEORIGIN",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Cross-Origin-Opener-Policy": "same-origin-allow-popups",
  });
  if (process.env.NODE_ENV === "production") {
    res.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
  }
  next();
});
app.use(express.json({ limit: "6mb" }));

const CANONICAL_HOST = "dezoratechnologies.com";

function requestHost(req) {
  return String(req.get("x-forwarded-host") || req.get("host") || "").split(",")[0].trim();
}

function requestProto(req) {
  const forwarded = String(req.get("x-forwarded-proto") || "").split(",")[0].trim().toLowerCase();
  if (forwarded) return forwarded;
  return req.secure ? "https" : req.protocol;
}

function isLocalHost(host) {
  const hostname = host.replace(/:\d+$/, "").toLowerCase();
  return hostname === "localhost" || hostname === "127.0.0.1" || hostname === "::1" || hostname === "[::1]";
}

app.use((req, res, next) => {
  const host = requestHost(req);
  if (!host || isLocalHost(host)) return next();

  const hostname = host.replace(/:\d+$/, "").toLowerCase();
  const proto = requestProto(req);
  const forceHttps = process.env.NODE_ENV === "production" && proto !== "https";
  const forceApex = hostname === `www.${CANONICAL_HOST}`;
  if (!forceHttps && !forceApex) return next();

  const targetHost = forceApex ? CANONICAL_HOST : hostname;
  return res.redirect(301, `https://${targetHost}${req.originalUrl}`);
});

app.use((req, res, next) => {
  const destination = redirectDestination(req.path);
  if (!destination) return next();
  const suffix = req.originalUrl.slice(req.path.length);
  return res.redirect(301, `${destination}${suffix}`);
});
app.get("/api/health", (_req, res) => {
  res.set("Cache-Control", "no-store").json({ ok: true, status: "ok" });
});
app.get("/llms.txt", (_req, res) => {
  const distFile = path.join(clientDist, "llms.txt");
  const publicFile = path.join(projectRoot, "public", "llms.txt");
  const file = fs.existsSync(distFile) ? distFile : publicFile;
  res.set("Content-Type", "text/plain; charset=utf-8");
  res.sendFile(file);
});
app.use("/api", createPublicMailRouter());
app.use(session({
  name: "dezora_admin_session",
  secret: process.env.SESSION_SECRET || "local-development-only-change-this-secret",
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 8 * 60 * 60 * 1000,
  },
}));

function sendError(res, status, message) {
  return res.status(status).json({ error: message });
}

function requireCsrf(req, res, next) {
  const supplied = req.get("x-csrf-token") || "";
  const expected = req.session.csrfToken || "";
  const suppliedBuffer = Buffer.from(supplied);
  const expectedBuffer = Buffer.from(expected);
  if (!supplied || suppliedBuffer.length !== expectedBuffer.length || !crypto.timingSafeEqual(suppliedBuffer, expectedBuffer)) {
    return sendError(res, 403, "Your session expired. Refresh the page and try again.");
  }
  next();
}

function requireAdmin(req, res, next) {
  if (!req.session.admin) return sendError(res, 401, "Please sign in to continue.");
  next();
}

function nextSeriesId(values, defaultPrefix, defaultNumber) {
  let maxNum = 0;
  let prefix = defaultPrefix;
  let padLength = String(defaultNumber).length;
  for (const val of values) {
    const match = String(val || "").trim().toUpperCase().match(/^([A-Z]*)(\d+)$/);
    if (match) {
      const num = parseInt(match[2], 10);
      if (num > maxNum) {
        maxNum = num;
        if (match[1]) prefix = match[1];
        padLength = match[2].length;
      }
    }
  }
  const nextNum = maxNum > 0 ? maxNum + 1 : defaultNumber;
  return `${prefix}${String(nextNum).padStart(padLength, "0")}`;
}

function referenceNumber(value, prefix) {
  const normalized = String(value || "").trim().toUpperCase();
  if (!normalized || /^(DT|DZ|DEZ)/.test(normalized)) return normalized;
  return `${prefix}${normalized.replace(/\s+/g, "")}`;
}

function isValidDate(value) {
  return /^\d{4}-\d{2}-\d{2}$/.test(value)
    && !Number.isNaN(Date.parse(`${value}T00:00:00Z`))
    && new Date(`${value}T00:00:00Z`).toISOString().slice(0, 10) === value;
}

function certificateInput(body) {
  const certificateId = referenceNumber(body.certificate_id, "DTB");
  const studentId = referenceNumber(body.student_id, "DT");
  const studentName = String(body.student_name || "").trim();
  const guardianName = String(body.guardian_name || "").trim();
  const city = String(body.city || "").trim();
  const courseName = String(body.course_name || "").trim();
  const batchName = String(body.batch_name || "").trim();
  const duration = String(body.internship_duration || "").trim();
  const startDate = String(body.start_date || "").trim();
  const endDate = String(body.end_date || "").trim();
  const trainingMode = String(body.training_mode || "").trim();
  const mentorName = String(body.mentor_name || "").trim();
  const grade = String(body.grade || "").trim();
  const performance = String(body.performance || "").trim();
  const issueDate = String(body.issue_date || "").trim();
  let studentImage = null;
  const imageData = String(body.student_image || "");
  if (imageData) {
    const match = imageData.match(/^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/]+={0,2})$/);
    if (!match) return { error: "Student photo must be a JPG, PNG, or WebP image." };
    const bytes = Buffer.from(match[2], "base64");
    if (!bytes.length || bytes.length > 4 * 1024 * 1024) return { error: "Student photo must be smaller than 4 MB." };
    studentImage = { bytes, mime: match[1] };
  }
  const validDateRange = (!startDate && !endDate)
    || (isValidDate(startDate) && isValidDate(endDate) && startDate <= endDate);

  if (!certificateId || !studentId || !studentName || !courseName || !duration || !isValidDate(issueDate) || !validDateRange) {
    return { error: "Complete every field and enter a valid issue date." };
  }
  if (certificateId.length > 80 || studentId.length > 80 || studentName.length > 160 || guardianName.length > 160 || city.length > 120 || courseName.length > 160 || batchName.length > 160 || duration.length > 120 || trainingMode.length > 40 || mentorName.length > 160 || grade.length > 80 || performance.length > 3000) {
    return { error: "One or more fields are too long." };
  }
  return { certificateId, studentId, studentName, guardianName, city, courseName, batchName, duration, startDate: startDate || null, endDate: endDate || null, trainingMode, mentorName, grade, performance, issueDate, studentImage, removeStudentImage: body.remove_student_image === true };
}

app.get("/api/auth/session", async (req, res, next) => {
  if (!req.session.csrfToken) req.session.csrfToken = crypto.randomBytes(32).toString("hex");
  try {
    let admin = req.session.admin || null;
    if (admin) {
      const [rows] = await pool.execute("SELECT IF(admin_image IS NULL, NULL, '/api/admin/profile/photo') AS profile_image_url FROM admin_users WHERE id = ? LIMIT 1", [admin.id]);
      admin = { ...admin, profile_image_url: rows[0]?.profile_image_url || null };
    }
    res.set("Cache-Control", "no-store").json({ csrfToken: req.session.csrfToken, admin });
  } catch (error) {
    next(error);
  }
});

app.post("/api/auth/login", requireCsrf, async (req, res, next) => {
  try {
    const username = String(req.body.username || "").trim();
    const password = String(req.body.password || "");
    if (!username || !password) return sendError(res, 400, "Enter your username and password.");

    const [rows] = await pool.execute(
      "SELECT id, username, password_hash, IF(admin_image IS NULL, NULL, '/api/admin/profile/photo') AS profile_image_url FROM admin_users WHERE username = ? LIMIT 1",
      [username],
    );
    const admin = rows[0];
    if (!admin || !(await bcrypt.compare(password, admin.password_hash))) {
      return sendError(res, 401, "Username or password is incorrect.");
    }

    await new Promise((resolve, reject) => req.session.regenerate((error) => error ? reject(error) : resolve()));
    req.session.admin = { id: admin.id, username: admin.username };
    req.session.csrfToken = crypto.randomBytes(32).toString("hex");
    res.json({ admin: { ...req.session.admin, profile_image_url: admin.profile_image_url }, csrfToken: req.session.csrfToken });
  } catch (error) {
    next(error);
  }
});

app.post("/api/auth/logout", requireCsrf, (req, res, next) => {
  req.session.destroy((error) => {
    if (error) return next(error);
    res.clearCookie("dezora_admin_session", { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production" });
    res.json({ ok: true });
  });
});

app.put("/api/admin/account", requireCsrf, requireAdmin, async (req, res, next) => {
  const currentPassword = String(req.body.current_password || "");
  const newUsername = String(req.body.new_username || "").trim();
  const newPassword = String(req.body.new_password || "");
  if (!currentPassword) return sendError(res, 400, "Enter your current password to confirm this change.");
  if ((!newUsername || newUsername === req.session.admin.username) && !newPassword) return sendError(res, 400, "Enter a different username or a new password.");
  if (newUsername && (newUsername.length < 3 || newUsername.length > 80)) return sendError(res, 400, "The username must be between 3 and 80 characters.");
  if (newPassword && (newPassword.length < 8 || newPassword.length > 128)) return sendError(res, 400, "The new password must be between 8 and 128 characters.");

  try {
    const [rows] = await pool.execute("SELECT id, username, password_hash FROM admin_users WHERE id = ? LIMIT 1", [req.session.admin.id]);
    const admin = rows[0];
    if (!admin || !(await bcrypt.compare(currentPassword, admin.password_hash))) {
      return sendError(res, 401, "Your current password is incorrect.");
    }
    const username = newUsername || admin.username;
    const passwordHash = newPassword ? await bcrypt.hash(newPassword, 12) : admin.password_hash;
    await pool.execute("UPDATE admin_users SET username = ?, password_hash = ? WHERE id = ?", [username, passwordHash, admin.id]);
    req.session.admin = { id: admin.id, username };
    res.set("Cache-Control", "no-store").json({ admin: req.session.admin, message: "Administrator login details updated successfully." });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") return sendError(res, 409, "That username is already in use. Choose a different username.");
    next(error);
  }
});

app.get("/api/admin/profile/photo", requireAdmin, async (req, res, next) => {
  try {
    const [rows] = await pool.execute("SELECT admin_image, admin_image_mime FROM admin_users WHERE id = ? AND admin_image IS NOT NULL LIMIT 1", [req.session.admin.id]);
    if (!rows.length) return sendError(res, 404, "Administrator profile photo was not found.");
    res.set({ "Content-Type": rows[0].admin_image_mime, "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" }).send(rows[0].admin_image);
  } catch (error) {
    next(error);
  }
});

app.put("/api/admin/profile", requireCsrf, requireAdmin, async (req, res, next) => {
  const dataUrl = String(req.body.profile_image || "");
  const removePhoto = req.body.remove_profile_image === true;
  let photo = null;
  if (dataUrl) {
    const match = dataUrl.match(/^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/]+={0,2})$/);
    if (!match) return sendError(res, 400, "Profile photo must be a JPG, PNG, or WebP image.");
    const bytes = Buffer.from(match[2], "base64");
    if (!bytes.length || bytes.length > 4 * 1024 * 1024) return sendError(res, 400, "Profile photo must be smaller than 4 MB.");
    photo = { bytes, mime: match[1] };
  }
  if (!photo && !removePhoto) return sendError(res, 400, "Choose a profile photo or remove the current one.");
  try {
    if (removePhoto) await pool.execute("UPDATE admin_users SET admin_image = NULL, admin_image_mime = NULL WHERE id = ?", [req.session.admin.id]);
    else await pool.execute("UPDATE admin_users SET admin_image = ?, admin_image_mime = ? WHERE id = ?", [photo.bytes, photo.mime, req.session.admin.id]);
    const imageUrl = photo ? `/api/admin/profile/photo?v=${Date.now()}` : null;
    res.set("Cache-Control", "no-store").json({ profile_image_url: imageUrl, message: photo ? "Profile photo updated successfully." : "Profile photo removed." });
  } catch (error) {
    next(error);
  }
});

app.get("/api/certificates/verify", async (req, res, next) => {
  const identifier = String(req.query.identifier || "").trim().toUpperCase();
  if (!identifier || identifier.length > 80) return sendError(res, 400, "Enter a valid student ID or certificate number.");
  try {
    const [rows] = await pool.execute(
      "SELECT certificate_id, student_id, student_name, guardian_name, city, course_name, batch_name, internship_duration, DATE_FORMAT(start_date, '%Y-%m-%d') AS start_date, DATE_FORMAT(end_date, '%Y-%m-%d') AS end_date, training_mode, mentor_name, grade, performance, DATE_FORMAT(issue_date, '%Y-%m-%d') AS issue_date, status, IF(student_image IS NULL, NULL, CONCAT('/api/certificates/', certificate_id, '/photo')) AS student_image_url FROM certificates WHERE certificate_id = ? OR student_id = ? ORDER BY (certificate_id = ?) DESC LIMIT 1",
      [identifier, identifier, identifier],
    );
    if (!rows.length) return sendError(res, 404, "No certificate was found with that ID.");
    res.set("Cache-Control", "no-store").json(rows[0]);
  } catch (error) {
    next(error);
  }
});

app.get("/api/certificates/:certificateId/photo", async (req, res, next) => {
  try {
    const [rows] = await pool.execute("SELECT student_image, student_image_mime FROM certificates WHERE certificate_id = ? AND student_image IS NOT NULL LIMIT 1", [String(req.params.certificateId || "").trim().toUpperCase()]);
    if (!rows.length) return sendError(res, 404, "Student photo was not found.");
    res.set({ "Content-Type": rows[0].student_image_mime, "Cache-Control": "public, max-age=300", "X-Content-Type-Options": "nosniff" }).send(rows[0].student_image);
  } catch (error) {
    next(error);
  }
});

app.get("/api/admin/next-ids", requireAdmin, async (req, res, next) => {
  try {
    const [rows] = await pool.query("SELECT certificate_id, student_id FROM certificates");
    res.json({
      certificate_id: nextSeriesId(rows.map((row) => row.certificate_id), "DTB", 1001),
      student_id: nextSeriesId(rows.map((row) => row.student_id), "DT", 2026001),
    });
  } catch (error) {
    next(error);
  }
});

app.get("/api/admin/dashboard", requireAdmin, async (req, res, next) => {
  try {
    const [[stats]] = await pool.query(
      "SELECT COUNT(*) AS total, COALESCE(SUM(status = 'Valid'), 0) AS valid, COALESCE(SUM(status = 'Revoked'), 0) AS revoked, COUNT(DISTINCT student_id) AS students FROM certificates",
    );
    res.json({ admin: req.session.admin, stats });
  } catch (error) {
    next(error);
  }
});

app.get("/api/admin/certificates", requireAdmin, async (req, res, next) => {
  try {
    const search = String(req.query.q || "").trim().slice(0, 100);
    const baseSelect = "SELECT certificate_id, student_id, student_name, guardian_name, city, course_name, batch_name, internship_duration, DATE_FORMAT(start_date, '%Y-%m-%d') AS start_date, DATE_FORMAT(end_date, '%Y-%m-%d') AS end_date, training_mode, mentor_name, grade, performance, DATE_FORMAT(issue_date, '%Y-%m-%d') AS issue_date, status, IF(student_image IS NULL, NULL, CONCAT('/api/certificates/', certificate_id, '/photo')) AS student_image_url FROM certificates";
    let rows;
    if (!search) {
      [rows] = await pool.query(`${baseSelect} ORDER BY created_at DESC LIMIT 500`);
    } else {
      const like = `%${search.replace(/[\\%_]/g, "\\$&")}%`;
      [rows] = await pool.execute(
        `${baseSelect} WHERE certificate_id LIKE ? OR student_id LIKE ? OR student_name LIKE ? OR course_name LIKE ? OR guardian_name LIKE ? OR city LIKE ? OR batch_name LIKE ? OR mentor_name LIKE ? ORDER BY created_at DESC LIMIT 500`,
        [like, like, like, like, like, like, like, like],
      );
    }
        rows.sort((a, b) =>
      String(a.certificate_id || "").localeCompare(String(b.certificate_id || ""), undefined, { numeric: true, sensitivity: "base" })
    );
    res.json(rows);
  } catch (error) {
    next(error);
  }
});

app.get("/api/admin/courses", requireAdmin, async (req, res, next) => {
  try {
    const [rows] = await pool.query("SELECT id, course_name FROM courses ORDER BY course_name ASC");
    res.json(rows);
  } catch (error) {
    next(error);
  }
});

app.post("/api/admin/courses", requireCsrf, requireAdmin, async (req, res, next) => {
  const courseName = String(req.body.course_name || "").trim();
  if (!courseName || courseName.length > 160) return sendError(res, 400, "Enter a course name up to 160 characters.");
  try {
    const [result] = await pool.execute("INSERT INTO courses (course_name) VALUES (?)", [courseName]);
    res.status(201).json({ id: result.insertId, course_name: courseName, message: "Course added successfully." });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") return sendError(res, 409, "That course already exists.");
    next(error);
  }
});

app.delete("/api/admin/courses/:courseId", requireCsrf, requireAdmin, async (req, res, next) => {
  const courseId = Number(req.params.courseId);
  if (!Number.isSafeInteger(courseId) || courseId < 1) return sendError(res, 400, "Choose a valid course.");
  try {
    const [courses] = await pool.execute("SELECT course_name FROM courses WHERE id = ? LIMIT 1", [courseId]);
    if (!courses.length) return sendError(res, 404, "Course was not found.");
    const [[usage]] = await pool.execute("SELECT COUNT(*) AS total FROM certificates WHERE course_name = ?", [courses[0].course_name]);
    if (Number(usage.total) > 0) return sendError(res, 409, `This course is assigned to ${usage.total} student record(s). Update those records before deleting the course.`);
    await pool.execute("DELETE FROM courses WHERE id = ?", [courseId]);
    res.json({ message: `${courses[0].course_name} deleted successfully.` });
  } catch (error) {
    next(error);
  }
});

app.post("/api/admin/certificates", requireCsrf, requireAdmin, async (req, res, next) => {
  const input = certificateInput(req.body);
  if (input.error) return sendError(res, 400, input.error);
  try {
    await pool.execute(
      "INSERT INTO certificates (certificate_id, student_id, student_name, guardian_name, city, course_name, batch_name, internship_duration, start_date, end_date, training_mode, mentor_name, grade, performance, issue_date, student_image, student_image_mime) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
      [input.certificateId, input.studentId, input.studentName, input.guardianName || null, input.city || null, input.courseName, input.batchName || null, input.duration, input.startDate, input.endDate, input.trainingMode || null, input.mentorName || null, input.grade || null, input.performance || null, input.issueDate, input.studentImage?.bytes || null, input.studentImage?.mime || null],
    );
    res.status(201).json({ message: "Certificate added successfully." });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      try {
        const [certificateMatch] = await pool.execute("SELECT 1 FROM certificates WHERE certificate_id = ? LIMIT 1", [input.certificateId]);
        if (certificateMatch.length) return sendError(res, 409, `Certificate No. ${input.certificateId} already exists. Enter a different certificate number.`);
        const [studentMatch] = await pool.execute("SELECT 1 FROM certificates WHERE student_id = ? LIMIT 1", [input.studentId]);
        if (studentMatch.length) return sendError(res, 409, `Student Reg. ID ${input.studentId} already exists. Enter a different student registration ID.`);
      } catch (lookupError) {
        return next(lookupError);
      }
    }
    next(error);
  }
});

app.put("/api/admin/certificates/:certificateId", requireCsrf, requireAdmin, async (req, res, next) => {
  const originalId = String(req.params.certificateId || "").trim().toUpperCase();
  const input = certificateInput(req.body);
  if (!originalId || originalId.length > 80) return sendError(res, 400, "Invalid certificate number.");
  if (input.error) return sendError(res, 400, input.error);
  try {
    let updateQuery = "UPDATE certificates SET certificate_id = ?, student_id = ?, student_name = ?, guardian_name = ?, city = ?, course_name = ?, batch_name = ?, internship_duration = ?, start_date = ?, end_date = ?, training_mode = ?, mentor_name = ?, grade = ?, performance = ?, issue_date = ?";
    const updateValues = [input.certificateId, input.studentId, input.studentName, input.guardianName || null, input.city || null, input.courseName, input.batchName || null, input.duration, input.startDate, input.endDate, input.trainingMode || null, input.mentorName || null, input.grade || null, input.performance || null, input.issueDate];
    if (input.removeStudentImage) updateQuery += ", student_image = NULL, student_image_mime = NULL";
    else if (input.studentImage) {
      updateQuery += ", student_image = ?, student_image_mime = ?";
      updateValues.push(input.studentImage.bytes, input.studentImage.mime);
    }
    updateQuery += " WHERE certificate_id = ?";
    updateValues.push(originalId);
    const [result] = await pool.execute(updateQuery, updateValues);
    if (!result.affectedRows) {
      const [rows] = await pool.execute("SELECT certificate_id FROM certificates WHERE certificate_id = ? LIMIT 1", [originalId]);
      if (!rows.length) return sendError(res, 404, "Certificate was not found.");
      return res.json({ message: "No changes were needed; the certificate details are already up to date." });
    }
    res.json({ message: "Certificate details updated successfully." });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      try {
        const [certificateMatch] = await pool.execute("SELECT 1 FROM certificates WHERE certificate_id = ? AND certificate_id <> ? LIMIT 1", [input.certificateId, originalId]);
        if (certificateMatch.length) return sendError(res, 409, `Certificate No. ${input.certificateId} already exists. Enter a different certificate number.`);
        const [studentMatch] = await pool.execute("SELECT 1 FROM certificates WHERE student_id = ? AND certificate_id <> ? LIMIT 1", [input.studentId, originalId]);
        if (studentMatch.length) return sendError(res, 409, `Student Reg. ID ${input.studentId} already exists. Enter a different student registration ID.`);
      } catch (lookupError) {
        return next(lookupError);
      }
    }
    next(error);
  }
});

app.patch("/api/admin/certificates/:certificateId/status", requireCsrf, requireAdmin, async (req, res, next) => {
  const certificateId = String(req.params.certificateId || "").trim().toUpperCase();
  const status = String(req.body.status || "");
  if (!certificateId || !["Valid", "Revoked"].includes(status)) return sendError(res, 400, "Choose a valid certificate status.");
  try {
    const [result] = await pool.execute("UPDATE certificates SET status = ? WHERE certificate_id = ?", [status, certificateId]);
    if (!result.affectedRows) {
      const [rows] = await pool.execute("SELECT certificate_id FROM certificates WHERE certificate_id = ? LIMIT 1", [certificateId]);
      if (!rows.length) return sendError(res, 404, "Certificate was not found.");
    }
    res.json({ message: `Certificate marked ${status.toLowerCase()}.` });
  } catch (error) {
    next(error);
  }
});

app.delete("/api/admin/certificates/:certificateId", requireCsrf, requireAdmin, async (req, res, next) => {
  const certificateId = String(req.params.certificateId || "").trim().toUpperCase();
  if (!certificateId || certificateId.length > 80) return sendError(res, 400, "Invalid certificate number.");
  try {
    const [result] = await pool.execute("DELETE FROM certificates WHERE certificate_id = ?", [certificateId]);
    if (!result.affectedRows) return sendError(res, 404, "Certificate was not found.");
    res.json({ message: "Certificate record deleted successfully." });
  } catch (error) {
    next(error);
  }
});

function prerenderedHtmlPath(urlPath) {
  const clean = normalizePathname(urlPath);
  if (clean === "/") return path.join(clientDist, "index.html");
  if (isAdminPath(clean)) return path.join(clientDist, "index.html");
  const nested = path.join(clientDist, clean.replace(/^\//, ""), "index.html");
  return fs.existsSync(nested) ? nested : path.join(clientDist, "index.html");
}

function sendNotFound(res) {
  const notFoundFile = path.join(clientDist, "404.html");
  res.status(404);
  if (fs.existsSync(notFoundFile)) return res.sendFile(notFoundFile);
  return res.type("html").send("<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"robots\" content=\"noindex, nofollow\"><title>Page Not Found | Dezora Technologies</title></head><body><h1>Page not found</h1><p><a href=\"/\">Home</a> · <a href=\"/#services\">Services</a> · <a href=\"/courses\">Courses</a> · <a href=\"/contact\">Contact</a></p></body></html>");
}

app.use("/api", (_req, res) => {
  sendError(res, 404, "Not found.");
});

if (process.env.NODE_ENV === "production") {
  app.use(
    express.static(clientDist, {
      index: false,
      redirect: false,
      setHeaders(res, filePath) {
        if (filePath.includes(`${path.sep}assets${path.sep}`)) {
          // Hashed build assets never change at the same URL.
          res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
        } else if (/\.(?:webp|png|jpe?g|svg|ico|woff2?|mp4)$/i.test(filePath)) {
          res.setHeader("Cache-Control", "public, max-age=2592000");
        } else {
          res.setHeader("Cache-Control", "public, max-age=3600");
        }
      },
    }),
  );
  app.get("/{*path}", (req, res) => {
    if (isPublicHtmlPath(req.path) || isAdminPath(req.path)) {
      return res.sendFile(prerenderedHtmlPath(req.path));
    }
    return sendNotFound(res);
  });
}

async function ensureStudentPhotoColumns() {
  const [columns] = await pool.execute(
    "SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'certificates' AND COLUMN_NAME IN ('student_image', 'student_image_mime')",
  );
  const existing = new Set(columns.map((column) => column.COLUMN_NAME));
  if (!existing.has("student_image")) await pool.query("ALTER TABLE certificates ADD COLUMN student_image MEDIUMBLOB NULL");
  if (!existing.has("student_image_mime")) await pool.query("ALTER TABLE certificates ADD COLUMN student_image_mime VARCHAR(40) NULL");

  const [adminColumns] = await pool.execute(
    "SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'admin_users' AND COLUMN_NAME IN ('admin_image', 'admin_image_mime')",
  );
  const existingAdminColumns = new Set(adminColumns.map((column) => column.COLUMN_NAME));
  if (!existingAdminColumns.has("admin_image")) await pool.query("ALTER TABLE admin_users ADD COLUMN admin_image MEDIUMBLOB NULL");
  if (!existingAdminColumns.has("admin_image_mime")) await pool.query("ALTER TABLE admin_users ADD COLUMN admin_image_mime VARCHAR(40) NULL");
}

async function ensureDefaultCourses() {
  const defaultCourses = [
    "Web Development",
    "Digital Marketing",
    "Video Editing",
    "Graphic Design",
    "Basic Computer",
    "Typing Course",
    "UI/UX Designing",
    "App Development",
  ];
  for (const name of defaultCourses) {
    await pool.query("INSERT IGNORE INTO courses (course_name) VALUES (?)", [name]);
  }
}

app.use((error, req, res, next) => {
  console.error(error);
  if (res.headersSent) return next(error);
  res.status(500).json({ error: "The service could not complete your request. Check the server and database configuration." });
});

Promise.all([ensureStudentPhotoColumns(), ensureDefaultCourses()])
  .catch((error) => console.error("Could not initialize database tables/courses:", error.message))
  .finally(() => {
    app.listen(port, () => console.log(`API listening on port ${port}`));
  });
