/**
 * Health and Care — JSON REST API Endpoints (Node.js / Express + mysql2)
 * Replaces: api/csrf.php, api/auth_login.php, api/auth_register.php,
 *           api/doctors.php, api/appointments.php, api/contact.php, api/feedback.php
 */

const crypto = require('crypto');
const express = require('express');
const db = require('../config/database');
const { __, isUrdu } = require('../includes/i18n');
const {
  csrfToken,
  verifyCsrfToken,
  currentUser,
  dashboardUrlForRole,
  verifyPassword,
  hashPassword,
  loginUserSession,
} = require('../includes/auth');

const router = express.Router();

function isValidEmail(val) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(val || '').trim());
}

function todayYmd() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function mapDoctorRow(d) {
  const tags = String(d.tags || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  if (tags.length === 0 && d.specialization) {
    tags.push(d.specialization);
  }
  return {
    dbId: Number(d.id),
    id: d.slug,
    name: d.full_name,
    title: d.title,
    department: d.department,
    deptId: d.dept_id,
    specialization: d.specialization,
    experience: d.experience,
    rating: Number(d.rating || 4.95).toFixed(2),
    reviews: Number(d.reviews_count || 0),
    avatar: d.avatar,
    hospital: d.hospital,
    education: d.education || 'PMDC Verified Medical Specialist',
    bio: d.bio || '',
    workingDays: d.working_days,
    workingHours: d.working_hours,
    nextAvailable: d.next_available,
    fee: d.fee_display,
    feeNumeric: Number(d.consultation_fee || 0),
    badge: d.badge,
    tags,
  };
}

function mapFeedbackRow(f) {
  const parts = String(f.patient_role || '').split('•');
  return {
    id: Number(f.id),
    name: f.patient_name,
    role: (parts[0] || 'Verified Patient').trim(),
    age: (parts[1] || 'Kot Sultan, Layyah').trim(),
    department: f.department,
    avatar: f.avatar,
    quote: f.comments,
    rating: Number(f.rating || 5),
    verified: true,
    treatment: f.treatment || 'Clinical Care',
    recoveryTime: f.recovery_time || 'Verified Recovery',
  };
}

// GET /api/csrf
router.get('/csrf', (req, res) => {
  const user = currentUser(req);
  res.json({
    csrf_token: csrfToken(req),
    logged_in: user !== null,
    user: user
      ? {
          full_name: user.full_name,
          role: user.role,
          email: user.email,
          phone: user.phone,
          dashboard: dashboardUrlForRole(user.role),
        }
      : null,
  });
});

// POST /api/auth/login
router.post('/auth/login', async (req, res) => {
  if (!verifyCsrfToken(req)) {
    return res.status(403).json({ success: false, message: __(req, 'err_csrf') });
  }

  const identifier = String(req.body?.identifier || '').trim();
  const password = String(req.body?.password || '');
  const roleTab = String(req.body?.role_tab || 'all').trim();

  if (!identifier || !password) {
    return res.status(422).json({ success: false, message: __(req, 'err_login_empty') });
  }

  try {
    const user = await db.queryOne(
      `SELECT u.* FROM users u
       LEFT JOIN patients p ON p.user_id = u.id
       WHERE u.email = ? OR u.phone = ? OR p.mr_number = ?
       LIMIT 1`,
      [identifier, identifier, identifier]
    );

    if (!user || !(await verifyPassword(password, user.password_hash))) {
      return res.status(401).json({ success: false, message: __(req, 'err_login_invalid') });
    }

    if (user.status !== 'active') {
      return res.status(403).json({ success: false, message: __(req, 'err_acct_inactive') });
    }

    if (roleTab === 'patient' && user.role !== 'patient') {
      return res.status(403).json({
        success: false,
        message: isUrdu(req)
          ? 'ڈاکٹر یا ایڈمن لاگ ان کے لیے براہِ کرم "عملہ و ڈاکٹرز" ٹیب منتخب کریں۔'
          : 'Please switch to the "Hospital Staff" tab for Doctor/Admin login.',
      });
    }

    if (roleTab === 'staff' && !['doctor', 'admin'].includes(user.role)) {
      return res.status(403).json({
        success: false,
        message: isUrdu(req)
          ? 'مریض اکاؤنٹ کے لیے براہِ کرم "مریض لاگ ان" ٹیب منتخب کریں۔'
          : 'Please switch to the "Patient Sign-In" tab for patient accounts.',
      });
    }

    await loginUserSession(req, user);
    const roleLbl = __(req, `role_${user.role}`, user.role);

    return res.json({
      success: true,
      message: isUrdu(req)
        ? `لاگ ان کامیاب! آپ کے ${roleLbl} ڈیش بورڈ پر منتقل کیا جا رہا ہے...`
        : `Login successful! Redirecting to your ${user.role.charAt(0).toUpperCase() + user.role.slice(1)} dashboard...`,
      role: user.role,
      redirect: dashboardUrlForRole(user.role),
    });
  } catch (err) {
    console.error('[API Auth Login]', err);
    return res.status(500).json({ success: false, message: 'Authentication error occurred.' });
  }
});

// POST /api/auth/register
router.post('/auth/register', async (req, res) => {
  if (!verifyCsrfToken(req)) {
    return res.status(403).json({ success: false, message: __(req, 'err_csrf') });
  }

  const fullName = String(req.body?.full_name || '').trim();
  const email = String(req.body?.email || '').trim();
  const phone = String(req.body?.phone || '').trim();
  let gender = String(req.body?.gender || 'Male');
  const dob = String(req.body?.dob || '').trim();
  const bloodGroup = String(req.body?.blood_group || '').trim();
  const address = String(req.body?.address || '').trim();
  const password = String(req.body?.password || '');
  const confirmPass = String(req.body?.confirm_password || '');

  const errors = [];
  if (fullName.length < 2) errors.push(__(req, 'err_req_name'));
  if (!isValidEmail(email)) errors.push(__(req, 'err_req_email'));
  if (phone.length < 7) errors.push(__(req, 'err_req_phone'));
  if (!['Male', 'Female', 'Other'].includes(gender)) gender = 'Male';
  if (password.length < 6) errors.push(__(req, 'err_pwd_short'));
  if (password !== confirmPass) errors.push(__(req, 'err_pwd_mismatch'));

  if (errors.length > 0) {
    return res.status(422).json({ success: false, message: errors.join(' ') });
  }

  try {
    const exists = await db.queryOne('SELECT id FROM users WHERE email = ? LIMIT 1', [email]);
    if (exists) {
      return res.status(409).json({ success: false, message: __(req, 'err_email_exists') });
    }

    const hash = await hashPassword(password);
    const { newUser, mrNumber } = await db.withTransaction(async (conn) => {
      const [uRes] = await conn.execute(
        `INSERT INTO users (full_name, email, phone, password_hash, role, status)
         VALUES (?, ?, ?, ?, 'patient', 'active')`,
        [fullName, email, phone, hash]
      );
      const userId = Number(uRes.insertId);
      const mr = `HC-MR-${1000 + userId}`;

      await conn.execute(
        `INSERT INTO patients (user_id, mr_number, date_of_birth, gender, blood_group, address)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [userId, mr, dob || null, gender, bloodGroup || null, address || null]
      );

      const [uRows] = await conn.execute('SELECT * FROM users WHERE id = ? LIMIT 1', [userId]);
      return { newUser: uRows[0], mrNumber: mr };
    });

    await loginUserSession(req, newUser);

    return res.status(201).json({
      success: true,
      mr_number: mrNumber,
      message: isUrdu(req)
        ? `اکاؤنٹ بن گیا! آپ کا ایم آر نمبر ${mrNumber} ہے۔ مریض پورٹل پر منتقل کیا جا رہا ہے...`
        : `Account created! Your Medical Record Number is ${mrNumber}. Redirecting to your Patient Portal...`,
      redirect: '/patient/dashboard',
    });
  } catch (err) {
    console.error('[API Auth Register]', err);
    return res.status(500).json({
      success: false,
      message: isUrdu(req)
        ? 'رجسٹریشن مکمل نہیں ہو سکی۔ براہِ کرم دوبارہ کوشش کریں۔'
        : 'Registration failed. Please try again.',
    });
  }
});

// GET /api/doctors
router.get('/doctors', async (req, res) => {
  try {
    const dept = String(req.query?.dept || 'all').trim();
    const rows =
      dept && dept !== 'all'
        ? await db.queryAll('SELECT * FROM doctors WHERE is_available = 1 AND dept_id = ? ORDER BY id ASC', [dept])
        : await db.queryAll('SELECT * FROM doctors WHERE is_available = 1 ORDER BY id ASC');

    return res.json({
      success: true,
      doctors: rows.map(mapDoctorRow),
    });
  } catch (err) {
    console.error('[API Doctors]', err);
    return res.status(500).json({ success: false, message: 'Failed to load doctors.' });
  }
});

// GET /api/appointments
router.get('/appointments', async (req, res) => {
  const doctorKey = String(req.query?.doctor_id || '').trim();
  const date = String(req.query?.date || '').trim();

  if (!doctorKey || !date) {
    return res.json({ success: true, booked_slots: [] });
  }

  try {
    const docIdNum = /^\d+$/.test(doctorKey) ? Number(doctorKey) : 0;
    const doc = await db.queryOne('SELECT id FROM doctors WHERE slug = ? OR id = ? LIMIT 1', [doctorKey, docIdNum]);
    if (!doc) {
      return res.json({ success: true, booked_slots: [] });
    }

    const rows = await db.queryAll(
      `SELECT appointment_time FROM appointments
       WHERE doctor_id = ? AND appointment_date = ? AND status IN ('Pending', 'Approved')`,
      [doc.id, date]
    );
    return res.json({
      success: true,
      booked_slots: rows.map((r) => r.appointment_time),
    });
  } catch (err) {
    console.error('[API Appointments GET]', err);
    return res.status(500).json({ success: false, message: 'Failed to check appointment slots.' });
  }
});

// POST /api/appointments
router.post('/appointments', async (req, res) => {
  if (!verifyCsrfToken(req)) {
    return res.status(403).json({ success: false, message: __(req, 'err_csrf') });
  }

  const patientName = String(req.body?.patient_name || '').trim();
  const patientEmail = String(req.body?.patient_email || '').trim();
  const patientPhone = String(req.body?.patient_phone || '').trim();
  const patientAddress = String(req.body?.patient_address || '').trim();
  const doctorKey = String(req.body?.doctor_id || '').trim();
  const department = String(req.body?.department || '').trim();
  const visitType = String(req.body?.visit_type || 'Hospital OPD (Kot Sultan)').trim();
  const apptDate = String(req.body?.appointment_date || '').trim();
  const apptTime = String(req.body?.appointment_time || '').trim();
  const message = String(req.body?.message || '').trim();

  const errors = [];
  if (patientName.length < 2) errors.push(__(req, 'err_req_name'));
  if (!isValidEmail(patientEmail)) errors.push(__(req, 'err_req_email'));
  if (patientPhone.length < 7) errors.push(__(req, 'err_req_phone'));
  if (!/^\d{4}-\d{2}-\d{2}$/.test(apptDate) || apptDate < todayYmd()) {
    errors.push(__(req, 'err_req_date'));
  }
  if (!apptTime) errors.push(__(req, 'err_req_time'));

  if (errors.length > 0) {
    return res.status(422).json({ success: false, message: errors.join(' ') });
  }

  try {
    let doc = null;
    if (doctorKey) {
      const docIdNum = /^\d+$/.test(doctorKey) ? Number(doctorKey) : 0;
      doc = await db.queryOne('SELECT * FROM doctors WHERE (slug = ? OR id = ?) AND is_available = 1 LIMIT 1', [
        doctorKey,
        docIdNum,
      ]);
    } else if (department && department !== 'all') {
      doc = await db.queryOne(
        'SELECT * FROM doctors WHERE (dept_id = ? OR department = ?) AND is_available = 1 ORDER BY id ASC LIMIT 1',
        [department, department]
      );
    } else {
      doc = await db.queryOne('SELECT * FROM doctors WHERE is_available = 1 ORDER BY id ASC LIMIT 1');
    }

    if (!doc) {
      return res.status(404).json({
        success: false,
        message: 'Selected doctor is currently unavailable. Please choose another specialist.',
      });
    }

    const result = await db.withTransaction(async (conn) => {
      const [dupRows] = await conn.execute(
        `SELECT id FROM appointments
         WHERE doctor_id = ? AND appointment_date = ? AND appointment_time = ?
           AND (patient_email = ? OR patient_phone = ?)
           AND status IN ('Pending', 'Approved')
         LIMIT 1`,
        [doc.id, apptDate, apptTime, patientEmail, patientPhone]
      );
      if (dupRows.length > 0) {
        return {
          conflict: true,
          message: isUrdu(req)
            ? 'ڈپلیکیٹ بکنگ: آپ پہلے ہی اس ڈاکٹر کے ساتھ اسی تاریخ اور وقت کی اپائنٹمنٹ بک کر چکے ہیں۔'
            : 'Duplicate booking detected: You already have an active appointment for this doctor at the same date and time.',
        };
      }

      const [confRows] = await conn.execute(
        `SELECT id FROM appointments
         WHERE doctor_id = ? AND appointment_date = ? AND appointment_time = ?
           AND status IN ('Pending', 'Approved')
         LIMIT 1`,
        [doc.id, apptDate, apptTime]
      );
      if (confRows.length > 0) {
        return {
          conflict: true,
          message: __(req, 'err_slot_taken'),
        };
      }

      let patientId = currentUser(req)?.patient_id || null;
      if (!patientId) {
        const [pRows] = await conn.execute(
          `SELECT p.id FROM patients p
           INNER JOIN users u ON u.id = p.user_id
           WHERE u.email = ? LIMIT 1`,
          [patientEmail]
        );
        if (pRows.length > 0) {
          patientId = Number(pRows[0].id);
        }
      }

      let tokenCode = '';
      for (;;) {
        tokenCode = 'HC-' + crypto.randomInt(100000, 1000000);
        const [tkRows] = await conn.execute('SELECT id FROM appointments WHERE token_code = ? LIMIT 1', [tokenCode]);
        if (tkRows.length === 0) break;
      }

      const [insRes] = await conn.execute(
        `INSERT INTO appointments
         (token_code, patient_id, doctor_id, patient_name, patient_email, patient_phone, patient_address,
          department, visit_type, appointment_date, appointment_time, message, status)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Pending')`,
        [
          tokenCode,
          patientId,
          doc.id,
          patientName,
          patientEmail,
          patientPhone,
          patientAddress || null,
          doc.department,
          visitType,
          apptDate,
          apptTime,
          message || null,
        ]
      );

      return { conflict: false, id: Number(insRes.insertId), tokenCode };
    });

    if (result.conflict) {
      return res.status(409).json({ success: false, message: result.message });
    }

    return res.status(201).json({
      success: true,
      message: isUrdu(req)
        ? 'آپ کی اپائنٹمنٹ کامیابی سے بک ہو گئی ہے اور منظوری کے لیے زیرِ التواء ہے۔'
        : 'Appointment booked successfully and marked as Pending.',
      appointment: {
        id: result.id,
        appointmentId: result.tokenCode,
        name: patientName,
        email: patientEmail,
        phone: patientPhone,
        doctorName: doc.full_name,
        doctorTitle: doc.title,
        doctorAvatar: doc.avatar,
        department: doc.department,
        date: apptDate,
        time: apptTime,
        visitType,
        hospital: doc.hospital,
        fee: doc.fee_display,
        status: 'Pending',
      },
    });
  } catch (err) {
    console.error('[API Appointments POST]', err);
    return res.status(500).json({ success: false, message: 'Database error while booking appointment.' });
  }
});

// POST /api/contact
router.post('/contact', async (req, res) => {
  if (!verifyCsrfToken(req)) {
    return res.status(403).json({ success: false, message: __(req, 'err_csrf') });
  }

  const name = String(req.body?.sender_name || '').trim();
  const email = String(req.body?.sender_email || '').trim();
  const phone = String(req.body?.sender_phone || '').trim();
  const subject = String(req.body?.subject || '').trim();
  const message = String(req.body?.message || '').trim();

  const errors = [];
  if (name.length < 2) errors.push(__(req, 'err_req_name'));
  if (!isValidEmail(email)) errors.push(__(req, 'err_req_email'));
  if (subject.length < 2) {
    errors.push(isUrdu(req) ? 'براہِ کرم موضوع درج کریں۔' : 'Please enter a subject.');
  }
  if (message.length < 5) {
    errors.push(isUrdu(req) ? 'براہِ کرم کم از کم 5 حروف کا پیغام تحریر کریں۔' : 'Please enter a message (at least 5 characters).');
  }

  if (errors.length > 0) {
    return res.status(422).json({ success: false, message: errors.join(' ') });
  }

  try {
    await db.execute(
      `INSERT INTO contact_messages (sender_name, sender_email, sender_phone, subject, message, is_read)
       VALUES (?, ?, ?, ?, ?, 0)`,
      [name, email, phone || null, subject, message]
    );
    return res.status(201).json({ success: true, message: __(req, 'msg_contact_saved') });
  } catch (err) {
    console.error('[API Contact]', err);
    return res.status(500).json({
      success: false,
      message: isUrdu(req) ? 'پیغام محفوظ کرنے میں خرابی پیش آئی۔' : 'Failed to save your message.',
    });
  }
});

// GET /api/feedback
router.get('/feedback', async (req, res) => {
  try {
    const dept = String(req.query?.dept || 'all').trim();
    const rows =
      dept && dept !== 'all'
        ? await db.queryAll('SELECT * FROM feedback WHERE is_approved = 1 AND department = ? ORDER BY id DESC', [dept])
        : await db.queryAll('SELECT * FROM feedback WHERE is_approved = 1 ORDER BY id DESC');

    return res.json({ success: true, feedback: rows.map(mapFeedbackRow) });
  } catch (err) {
    console.error('[API Feedback GET]', err);
    return res.status(500).json({ success: false, message: 'Failed to load feedback.' });
  }
});

// POST /api/feedback
router.post('/feedback', async (req, res) => {
  if (!verifyCsrfToken(req)) {
    return res.status(403).json({ success: false, message: __(req, 'err_csrf') });
  }

  const name = String(req.body?.patient_name || '').trim();
  const department = String(req.body?.department || 'general').trim();
  const rating = Math.max(1, Math.min(5, Number.parseInt(req.body?.rating || '5', 10) || 5));
  const treatment = String(req.body?.treatment || 'OPD Consultation').trim();
  const comments = String(req.body?.comments || '').trim();

  if (name.length < 2 || comments.length < 5) {
    return res.status(422).json({
      success: false,
      message: isUrdu(req)
        ? 'براہِ کرم اپنا نام اور کم از کم 5 حروف کی رائے درج کریں۔'
        : 'Please enter your name and feedback comments.',
    });
  }

  const patientId = currentUser(req)?.patient_id || null;

  try {
    await db.execute(
      `INSERT INTO feedback (patient_id, patient_name, patient_role, department, rating, treatment, recovery_time, comments, is_approved)
       VALUES (?, ?, 'Verified Patient • Kot Sultan', ?, ?, ?, 'Verified Review', ?, 1)`,
      [patientId, name, department, rating, treatment, comments]
    );
    return res.json({ success: true, message: __(req, 'msg_feedback_saved') });
  } catch (err) {
    console.error('[API Feedback POST]', err);
    return res.status(500).json({
      success: false,
      message: isUrdu(req) ? 'رائے محفوظ کرنے میں خرابی پیش آئی۔' : 'Could not save feedback.',
    });
  }
});

module.exports = {
  router,
  mapDoctorRow,
  mapFeedbackRow,
};
