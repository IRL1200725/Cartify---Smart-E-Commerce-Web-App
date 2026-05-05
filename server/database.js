/* ============================================================
   database.js — SQLite setup and query helpers
   Uses better-sqlite3 (synchronous, no async needed)
============================================================ */

const Database = require('better-sqlite3');
const path     = require('path');

// Database file lives next to this script
const DB_PATH = path.join(__dirname, 'cartify.db');
const db      = new Database(DB_PATH);

// Enable WAL mode for better concurrent read performance
db.pragma('journal_mode = WAL');


/* ── Schema ───────────────────────────────────────────────── */

db.exec(`

  -- Users table
  CREATE TABLE IF NOT EXISTS users (
    id           TEXT PRIMARY KEY,
    first_name   TEXT NOT NULL,
    last_name    TEXT NOT NULL,
    email        TEXT NOT NULL UNIQUE,
    phone        TEXT,
    password_hash TEXT NOT NULL,
    address      TEXT DEFAULT '',
    city         TEXT DEFAULT '',
    country      TEXT DEFAULT 'Philippines',
    created_at   TEXT NOT NULL DEFAULT (datetime('now'))
  );

  -- Password reset tokens
  CREATE TABLE IF NOT EXISTS reset_tokens (
    token      TEXT PRIMARY KEY,
    user_id    TEXT NOT NULL,
    expires_at TEXT NOT NULL,
    used       INTEGER NOT NULL DEFAULT 0,
    FOREIGN KEY (user_id) REFERENCES users(id)
  );

`);


/* ── User queries ─────────────────────────────────────────── */

const queries = {

  /** Find a user by email */
  getUserByEmail: db.prepare(`
    SELECT * FROM users WHERE email = ? LIMIT 1
  `),

  /** Find a user by ID */
  getUserById: db.prepare(`
    SELECT * FROM users WHERE id = ? LIMIT 1
  `),

  /** Insert a new user */
  createUser: db.prepare(`
    INSERT INTO users (id, first_name, last_name, email, phone, password_hash)
    VALUES (@id, @firstName, @lastName, @email, @phone, @passwordHash)
  `),

  /** Update user profile fields */
  updateUser: db.prepare(`
    UPDATE users
    SET first_name = @firstName,
        last_name  = @lastName,
        email      = @email,
        phone      = @phone,
        address    = @address,
        city       = @city,
        country    = @country
    WHERE id = @id
  `),

  /** Update password hash only */
  updatePassword: db.prepare(`
    UPDATE users SET password_hash = @passwordHash WHERE id = @id
  `),

  /** Insert a password reset token */
  createResetToken: db.prepare(`
    INSERT INTO reset_tokens (token, user_id, expires_at)
    VALUES (@token, @userId, @expiresAt)
  `),

  /** Find a valid (unused, non-expired) reset token */
  getValidResetToken: db.prepare(`
    SELECT * FROM reset_tokens
    WHERE token = ?
      AND used = 0
      AND expires_at > datetime('now')
    LIMIT 1
  `),

  /** Mark a reset token as used */
  markTokenUsed: db.prepare(`
    UPDATE reset_tokens SET used = 1 WHERE token = ?
  `),

  /** Delete expired tokens (run periodically) */
  deleteExpiredTokens: db.prepare(`
    DELETE FROM reset_tokens WHERE expires_at < datetime('now')
  `),

};

module.exports = { db, queries };
