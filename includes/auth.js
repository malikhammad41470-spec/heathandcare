/**
 * Health and Care — Authentication, Session Security, CSRF, RBAC & Upload Validation (Node.js)
 */

const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');
const multer = require('multer');
const db = require('../config/database');
const { __, isUrdu } = require('./i18n');

/**
 * XSS-safe HTML escaping helper.
 */
function e(value) {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/**
 * URL helper returning root-relative path.
 */
function appUrl(relPath = '') {
  const clean = String(relPath || '').replace(/^\/+/, '');
  return '/' + clean;
}

function dashboardUrlForRole(role) {
  switch (role) {
    case 'admin':
      return '/admin/dashboard';
    case 'doctor':
      return '/doctor/dashboard';
    default:
      return '/patient/dashboard';
  }
}

/**
 * Password Hashing & Verification (100% compatible with existing PHP $2y$ and Node $2b$ BCRYPT hashes).
 */
async function hashPassword(plain) {
  return bcrypt.hash(String(plain), 10);
}

async function verifyPassword(plain, hash) {
  if (!plain || !hash) return false;
  const normalizedHash = String(hash).replace(/^\$2y\$/, '$2b$');
  return bcrypt.compare(String(plain), normalizedHash);
}

/**
 * CSRF Protection Helpers
 */
function csrfToken(req) {
  if (!req.session) return '';
  if (!req.session.csrfToken) {
    req.session.csrfToken = crypto.randomBytes(32).toString('hex');
  }
  return req.session.csrfToken;
}

function csrfField(req) {
  return `<input type="hidden" name="csrf_token" value="${e(csrfToken(req))}">`;
}

function verifyCsrfToken(req, candidateToken) {
  const sessionToken = req.session?.csrfToken;
  const submitted = candidateToken || req.body?.csrf_token || req.get('x-csrf-token') || '';
  if (!sessionToken || !submitted) return false;
  const a = Buffer.from(String(sessionToken), 'utf8');
  const b = Buffer.from(String(submitted), 'utf8');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

function requireValidCsrf(req, res, next) {
  if (!verifyCsrfToken(req)) {
    return res.status(403).send(e(__(req, 'err_csrf')));
  }
  return next();
}

/**
 * Flash Messages stored in express-session.
 */
function setFlash(req, type, message) {
  if (!req.session) return;
  req.session.flashMsg = { type, message };
}

function consumeFlash(req) {
  if (req.session && req.session.flashMsg) {
    const flash = req.session.flashMsg;
    delete req.session.flashMsg;
    return flash;
  }
  return null;
}

function isLoggedIn(req) {
  return Boolean(req.session && req.session.user && req.session.user.id);
}

function currentUser(req) {
  return req.session?.user || null;
}

/**
 * Populate session user payload after login/register with regenerated session ID.
 */
async function loginUserSession(req, userRow) {
  let patientId = null;
  let mrNumber = null;
  let doctorId = null;

  if (userRow.role === 'patient') {
    const pat = await db.queryOne('SELECT id, mr_number FROM patients WHERE user_id = ? LIMIT 1', [userRow.id]);
    if (pat) {
      patientId = Number(pat.id);
      mrNumber = pat.mr_number;
    }
  } else if (userRow.role === 'doctor') {
    const doc = await db.queryOne('SELECT id, slug FROM doctors WHERE user_id = ? LIMIT 1', [userRow.id]);
    if (doc) {
      doctorId = Number(doc.id);
    }
  }

  const csrf = req.session?.csrfToken || crypto.randomBytes(32).toString('hex');

  await new Promise((resolve, reject) => {
    req.session.regenerate((err) => {
      if (err) return reject(err);
      req.session.csrfToken = csrf;
      req.session.user = {
        id: Number(userRow.id),
        full_name: userRow.full_name,
        email: userRow.email,
        phone: userRow.phone || '',
        role: userRow.role,
        patient_id: patientId,
        mr_number: mrNumber,
        doctor_id: doctorId,
      };
      return req.session.save((saveErr) => (saveErr ? reject(saveErr) : resolve()));
    });
  });

  await db.execute('UPDATE users SET last_login_at = NOW() WHERE id = ?', [userRow.id]);
}

/**
 * Auth & Role-Based Access Control (RBAC) Express Middlewares.
 */
async function requireLogin(req, res, next) {
  try {
    if (!isLoggedIn(req)) {
      setFlash(
        req,
        'error',
        isUrdu(req)
          ? 'اپنے پورٹل تک رسائی کے لیے براہِ کرم لاگ ان کریں۔'
          : 'Please sign in to access your portal.'
      );
      return res.redirect('/auth/login');
    }

    const row = await db.queryOne('SELECT id, status, role FROM users WHERE id = ? LIMIT 1', [req.session.user.id]);
    if (!row || row.status !== 'active') {
      req.session.destroy(() => {
        res.redirect('/auth/login?inactive=1');
      });
      return;
    }
    return next();
  } catch (err) {
    console.error('[HealthAndCare Auth Middleware]', err);
    return res.status(500).send('Authentication verification error.');
  }
}

function requireRole(allowedRoles) {
  return async (req, res, next) => {
    await requireLogin(req, res, () => {
      const user = currentUser(req);
      if (!user || !allowedRoles.includes(user.role)) {
        setFlash(
          req,
          'error',
          isUrdu(req)
            ? 'رسائی ممنوع: آپ کو اس حصے کو دیکھنے کی اجازت نہیں ہے۔'
            : 'Access denied: You do not have permission to view that section.'
        );
        return res.status(403).redirect(dashboardUrlForRole(user?.role || 'patient'));
      }
      return next();
    });
  };
}

/**
 * Secure Image Upload Handler using Multer (JPG, PNG, WEBP up to 3MB) + magic-byte validation.
 */
const UPLOAD_DOCTORS_DIR = path.join(__dirname, '..', 'uploads', 'doctors');

const doctorUpload = multer({
  storage: multer.diskStorage({
    destination(_req, _file, cb) {
      fs.mkdirSync(UPLOAD_DOCTORS_DIR, { recursive: true });
      cb(null, UPLOAD_DOCTORS_DIR);
    },
    filename(_req, file, cb) {
      const mimeExt = {
        'image/jpeg': 'jpg',
        'image/png': 'png',
        'image/webp': 'webp',
      }[file.mimetype] || 'jpg';
      const rand = crypto.randomBytes(8).toString('hex');
      cb(null, `doctor_${rand}.${mimeExt}`);
    },
  }),
  limits: { fileSize: 3 * 1024 * 1024 },
  fileFilter(_req, file, cb) {
    const allowed = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowed.includes(file.mimetype)) {
      return cb(new Error('Invalid image format. Only JPG, PNG, and WEBP images are allowed.'));
    }
    return cb(null, true);
  },
});

function validateUploadedImageSignature(filePath) {
  const fd = fs.openSync(filePath, 'r');
  try {
    const buf = Buffer.alloc(12);
    const bytesRead = fs.readSync(fd, buf, 0, 12, 0);
    if (bytesRead < 4) return false;
    // JPEG: FF D8 FF
    if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return true;
    // PNG: 89 50 4E 47
    if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) return true;
    // WEBP: RIFF....WEBP
    if (
      bytesRead >= 12 &&
      buf.toString('ascii', 0, 4) === 'RIFF' &&
      buf.toString('ascii', 8, 12) === 'WEBP'
    ) {
      return true;
    }
    return false;
  } finally {
    fs.closeSync(fd);
  }
}

/**
 * Load Dynamic Site Settings from MySQL.
 */
async function getSiteSettings() {
  const defaults = {
    hospital_name: 'Health and Care',
    hospital_tagline: 'Kot Sultan, District Layyah',
    hero_title_1: 'Compassionate Care Meets',
    hero_title_2: 'Health and Care.',
    hero_description:
      "Bringing Pakistan's top-tier board-certified specialists to Kot Sultan, District Layyah. Experience 24/7 emergency response, modern diagnostic lab, ultrasound, digital X-ray, and compassionate clinical treatments under one roof.",
    emergency_phone: '(0606) 820122',
    mobile_whatsapp: '0300-1234567',
    clinic_hours: 'Open 24/7 (OPD: 09:00 AM - 09:00 PM)',
    hospital_address: 'Main Indus Highway, Kot Sultan, District Layyah, Punjab, Pakistan',
    ticker_status: 'Kot Sultan Emergency & Trauma Bay: Open 24/7',
  };

  try {
    const rows = await db.queryAll('SELECT setting_key, setting_value FROM site_settings');
    for (const r of rows) {
      defaults[r.setting_key] = r.setting_value;
    }
  } catch (_) {
    // Fallback gracefully
  }

  return defaults;
}

function slugify(text) {
  const base = String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'doctor';
  const suffix = crypto.randomBytes(2).toString('hex');
  return `${base}-${suffix}`;
}

module.exports = {
  e,
  appUrl,
  dashboardUrlForRole,
  hashPassword,
  verifyPassword,
  csrfToken,
  csrfField,
  verifyCsrfToken,
  requireValidCsrf,
  setFlash,
  consumeFlash,
  isLoggedIn,
  currentUser,
  loginUserSession,
  requireLogin,
  requireRole,
  doctorUpload,
  validateUploadedImageSignature,
  getSiteSettings,
  slugify,
};
