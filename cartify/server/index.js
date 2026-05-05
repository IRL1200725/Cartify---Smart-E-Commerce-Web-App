/* ============================================================
   index.js — Cartify Backend Server
   
   Routes:
     POST /api/auth/register        — create account
     POST /api/auth/login           — log in
     POST /api/auth/forgot-password — send reset email
     POST /api/auth/reset-password  — set new password
     GET  /api/auth/me              — get current user (via JWT)
     PUT  /api/auth/profile         — update profile
     PUT  /api/auth/change-password — change password
============================================================ */

// Load .env variables first
require('dotenv').config({ path: __dirname + '/.env' });

const express  = require('express');
const cors     = require('cors');
const bcrypt   = require('bcryptjs');
const jwt      = require('jsonwebtoken');
const crypto   = require('crypto');

const { queries }                = require('./database');
const { sendPasswordResetEmail, verifyMailer } = require('./mailer');

const app  = express();
const PORT = process.env.PORT || 3001;
const JWT_SECRET = process.env.JWT_SECRET || 'cartify-dev-secret-change-in-production';


/* ── Middleware ───────────────────────────────────────────── */

app.use(cors({
  origin: '*',   // allow the Live Server frontend on any local port
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

app.use(express.json());


/* ── Auth middleware (verify JWT) ─────────────────────────── */

function requireAuth(req, res, next) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Not authenticated.' });
  }
  try {
    const payload = jwt.verify(header.slice(7), JWT_SECRET);
    req.userId = payload.userId;
    next();
  } catch {
    res.status(401).json({ error: 'Session expired. Please log in again.' });
  }
}

/** Strip password_hash before sending user to client */
function safeUser(user) {
  const { password_hash, ...safe } = user;
  return safe;
}


/* ── POST /api/auth/register ──────────────────────────────── */

app.post('/api/auth/register', async (req, res) => {
  const { firstName, lastName, email, phone, password } = req.body;

  // Validate
  if (!firstName || !lastName || !email || !password) {
    return res.status(400).json({ error: 'All fields are required.' });
  }
  if (password.length < 8) {
    return res.status(400).json({ error: 'Password must be at least 8 characters.' });
  }

  // Check for duplicate email
  const existing = queries.getUserByEmail.get(email.toLowerCase());
  if (existing) {
    return res.status(409).json({ error: 'An account with this email already exists.' });
  }

  // Hash password and create user
  const passwordHash = await bcrypt.hash(password, 12);
  const id           = 'user-' + crypto.randomUUID();

  try {
    queries.createUser.run({
      id,
      firstName: firstName.trim(),
      lastName:  lastName.trim(),
      email:     email.toLowerCase().trim(),
      phone:     phone?.trim() || '',
      passwordHash,
    });
  } catch (err) {
    console.error('Register error:', err);
    return res.status(500).json({ error: 'Could not create account. Please try again.' });
  }

  const user  = queries.getUserById.get(id);
  const token = jwt.sign({ userId: id }, JWT_SECRET, { expiresIn: '7d' });

  res.status(201).json({ token, user: safeUser(user) });
});


/* ── POST /api/auth/login ─────────────────────────────────── */

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }

  const user = queries.getUserByEmail.get(email.toLowerCase().trim());
  if (!user) {
    return res.status(401).json({ error: 'Incorrect email or password.' });
  }

  const match = await bcrypt.compare(password, user.password_hash);
  if (!match) {
    return res.status(401).json({ error: 'Incorrect email or password.' });
  }

  const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '7d' });
  res.json({ token, user: safeUser(user) });
});


/* ── POST /api/auth/forgot-password ──────────────────────── */

app.post('/api/auth/forgot-password', async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ error: 'Email address is required.' });
  }

  const user = queries.getUserByEmail.get(email.toLowerCase().trim());

  // Always return success — never reveal whether the email exists
  if (!user) {
    return res.json({ message: 'If that email is registered, a reset link has been sent.' });
  }

  // Generate a secure random token (valid for 1 hour)
  const token     = crypto.randomBytes(32).toString('hex');
  const expiresAt = new Date(Date.now() + 60 * 60 * 1000)
    .toISOString()
    .replace('T', ' ')
    .slice(0, 19);  // SQLite datetime format

  queries.createResetToken.run({ token, userId: user.id, expiresAt });

  // Build the reset link pointing back to the frontend
  const appUrl    = process.env.APP_URL || 'http://127.0.0.1:5500';
  const resetLink = `${appUrl}/index.html#reset-password?token=${token}`;

  try {
    await sendPasswordResetEmail(user.email, user.first_name, resetLink);
    console.log(`📧  Reset email sent to ${user.email}`);
    res.json({ message: 'If that email is registered, a reset link has been sent.' });
  } catch (err) {
    console.error('Failed to send reset email:', err.message);
    res.status(500).json({ error: 'Failed to send email. Check your SMTP settings in .env.' });
  }
});


/* ── POST /api/auth/reset-password ───────────────────────── */

app.post('/api/auth/reset-password', async (req, res) => {
  const { token, password } = req.body;

  if (!token || !password) {
    return res.status(400).json({ error: 'Token and new password are required.' });
  }
  if (password.length < 8) {
    return res.status(400).json({ error: 'Password must be at least 8 characters.' });
  }

  const record = queries.getValidResetToken.get(token);
  if (!record) {
    return res.status(400).json({ error: 'This reset link is invalid or has expired.' });
  }

  const passwordHash = await bcrypt.hash(password, 12);
  queries.updatePassword.run({ passwordHash, id: record.user_id });
  queries.markTokenUsed.run(token);

  res.json({ message: 'Password updated successfully. You can now log in.' });
});


/* ── GET /api/auth/me ─────────────────────────────────────── */

app.get('/api/auth/me', requireAuth, (req, res) => {
  const user = queries.getUserById.get(req.userId);
  if (!user) return res.status(404).json({ error: 'User not found.' });
  res.json({ user: safeUser(user) });
});


/* ── PUT /api/auth/profile ────────────────────────────────── */

app.put('/api/auth/profile', requireAuth, (req, res) => {
  const { firstName, lastName, email, phone, address, city, country } = req.body;

  if (!firstName || !lastName || !email) {
    return res.status(400).json({ error: 'First name, last name, and email are required.' });
  }

  // Check email isn't taken by another user
  const existing = queries.getUserByEmail.get(email.toLowerCase().trim());
  if (existing && existing.id !== req.userId) {
    return res.status(409).json({ error: 'That email is already in use by another account.' });
  }

  queries.updateUser.run({
    id:        req.userId,
    firstName: firstName.trim(),
    lastName:  lastName.trim(),
    email:     email.toLowerCase().trim(),
    phone:     phone?.trim()   || '',
    address:   address?.trim() || '',
    city:      city?.trim()    || '',
    country:   country         || 'Philippines',
  });

  const updated = queries.getUserById.get(req.userId);
  res.json({ user: safeUser(updated) });
});


/* ── PUT /api/auth/change-password ───────────────────────── */

app.put('/api/auth/change-password', requireAuth, async (req, res) => {
  const { currentPassword, newPassword } = req.body;

  if (!currentPassword || !newPassword) {
    return res.status(400).json({ error: 'Both current and new passwords are required.' });
  }
  if (newPassword.length < 8) {
    return res.status(400).json({ error: 'New password must be at least 8 characters.' });
  }

  const user  = queries.getUserById.get(req.userId);
  const match = await bcrypt.compare(currentPassword, user.password_hash);
  if (!match) {
    return res.status(401).json({ error: 'Current password is incorrect.' });
  }

  const passwordHash = await bcrypt.hash(newPassword, 12);
  queries.updatePassword.run({ passwordHash, id: req.userId });

  res.json({ message: 'Password changed successfully.' });
});


/* ── Cleanup expired tokens every hour ───────────────────── */

setInterval(() => {
  queries.deleteExpiredTokens.run();
}, 60 * 60 * 1000);


/* ── Start server ─────────────────────────────────────────── */

app.listen(PORT, async () => {
  console.log('');
  console.log('┌─────────────────────────────────────────┐');
  console.log('│         Cartify Server Running           │');
  console.log(`│         http://localhost:${PORT}             │`);
  console.log('└─────────────────────────────────────────┘');
  console.log('');
  await verifyMailer();
  console.log('');
});
