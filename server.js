/**
 * Health and Care Hospital & Specialist Medical Complex — Node.js / Express Server
 * Kot Sultan, District Layyah
 */

const crypto = require('crypto');
const path = require('path');
const express = require('express');
const cookieParser = require('cookie-parser');
const session = require('express-session');

const db = require('./config/database');
const { router: apiRouter } = require('./routes/api');
const authRouter = require('./routes/auth');
const publicRouter = require('./routes/public');
const portalsRouter = require('./routes/portals');
const adminRouter = require('./routes/admin');

const app = express();
const PORT = Number(process.env.PORT || 3000);
const SESSION_SECRET = process.env.SESSION_SECRET || crypto.createHash('sha256').update(__dirname + '_hc_portal_2026').digest('hex');

app.disable('x-powered-by');
app.set('trust proxy', 1);

// Body & Cookie Parsers
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true, limit: '2mb' }));
app.use(cookieParser());

// Secure Session Middleware
app.use(
  session({
    name: 'HC_PORTAL_SESS',
    secret: SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production' && process.env.HTTPS === 'true',
      maxAge: 24 * 60 * 60 * 1000,
    },
  })
);

// Static Frontend Asset Mounts Only (never expose config/, database/, includes/, routes/, views/)
const ROOT = __dirname;
app.use('/css', express.static(path.join(ROOT, 'css'), { maxAge: '1h' }));
app.use('/js', express.static(path.join(ROOT, 'js'), { maxAge: '1h' }));
app.use('/fonts', express.static(path.join(ROOT, 'fonts'), { maxAge: '7d' }));
app.use('/images', express.static(path.join(ROOT, 'images'), { maxAge: '1d' }));
app.use('/uploads', express.static(path.join(ROOT, 'uploads'), { dotfiles: 'deny', index: false }));

// Route Handlers
app.use('/api', apiRouter);
app.use('/auth', authRouter);
app.use('/admin', adminRouter);
app.use('/', portalsRouter);
app.use('/', publicRouter);

// 404 Fallback
app.use((req, res) => {
  res.status(404).send(`<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><title>404 — Health and Care</title><link rel="stylesheet" href="/css/custom.css"></head>
<body style="font-family: system-ui, sans-serif; background:#f8fafc; color:#0f172a; padding:4rem 1rem; text-align:center;">
  <h1 style="font-size:2rem; font-weight:800;">404 — Page Not Found</h1>
  <p style="color:#475569; margin:0.75rem 0 1.5rem;">The requested resource could not be found on Health and Care Hospital server.</p>
  <a href="/" style="display:inline-block; padding:0.75rem 1.5rem; background:#0d9488; color:#fff; border-radius:0.75rem; text-decoration:none; font-weight:700;">Return to Home</a>
</body>
</html>`);
});

// Error Handler
app.use((err, _req, res, _next) => {
  console.error('[HealthAndCare Server Error]', err);
  if (res.headersSent) return;
  res.status(500).send('Internal server error. Please verify MySQL server and database configuration.');
});

async function start() {
  try {
    await db.queryOne('SELECT 1 AS ok');
    app.listen(PORT, () => {
      console.log(`Health and Care Node.js Server running at http://localhost:${PORT}/`);
    });
  } catch (err) {
    console.error('[HealthAndCare Startup Error] Failed to connect to MySQL:', err.message);
    process.exit(1);
  }
}

if (require.main === module) {
  start();
}

module.exports = app;
