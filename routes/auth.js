/**
 * Health and Care — Authentication Pages & Handlers (Login, Register, Logout)
 * Replaces: auth/login.php, auth/register.php, auth/logout.php
 */

const express = require('express');
const db = require('../config/database');
const { __, isUrdu } = require('../includes/i18n');
const {
  e,
  csrfField,
  verifyCsrfToken,
  isLoggedIn,
  currentUser,
  dashboardUrlForRole,
  verifyPassword,
  hashPassword,
  loginUserSession,
  setFlash,
  getSiteSettings,
} = require('../includes/auth');
const { renderPage } = require('../includes/layout');

const router = express.Router();

function isValidEmail(val) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(val || '').trim());
}

async function renderLoginView(req, res, { error = '', identifierVal = '', selectedRole = 'patient' }) {
  const siteSettings = await getSiteSettings();
  const pageTitle = isUrdu(req) ? 'پورٹل لاگ ان — ہیلتھ اینڈ کیئر' : 'Portal Sign In — Health and Care';

  const roles = {
    patient: __(req, 'role_patient'),
    doctor: __(req, 'role_doctor'),
    admin: __(req, 'role_admin'),
  };

  const bodyHtml = `
<section class="py-14 px-4 sm:px-6 lg:px-8 mesh-gradient-hero">
  <div class="max-w-md mx-auto">
    <div class="bg-white rounded-3xl shadow-2xl border border-slate-200/80 p-7 sm:p-9">
      <div class="text-center mb-6">
        <div class="w-14 h-14 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center mx-auto mb-3 border border-teal-100">
          <i data-lucide="shield-check" class="w-7 h-7"></i>
        </div>
        <h1 class="text-2xl font-extrabold text-slate-900">${e(__(req, 'auth_title'))}</h1>
        <p class="text-xs text-slate-500 mt-1">${e(__(req, 'auth_sub'))}</p>
      </div>

      ${
        error
          ? `<div class="mb-5 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold flex items-start gap-2">
               <i data-lucide="alert-circle" class="w-4 h-4 flex-shrink-0 mt-0.5"></i>
               <span>${e(error)}</span>
             </div>`
          : ''
      }

      <form method="POST" action="/auth/login" class="space-y-4">
        ${csrfField(req)}

        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wide">${e(__(req, 'auth_role_lbl'))}</label>
          <div class="grid grid-cols-3 p-1 bg-slate-100 rounded-xl text-xs font-bold text-center gap-1">
            ${Object.entries(roles)
              .map(
                ([rKey, rLabel]) => `
              <label class="cursor-pointer">
                <input type="radio" name="portal_role" value="${e(rKey)}" ${selectedRole === rKey ? 'checked' : ''} class="peer sr-only" />
                <span class="block py-2 rounded-lg text-slate-500 peer-checked:bg-white peer-checked:text-teal-800 peer-checked:shadow-sm transition">
                  ${e(rLabel)}
                </span>
              </label>`
              )
              .join('')}
          </div>
        </div>

        <div>
          <label for="identifier" class="block text-xs font-bold text-slate-700 mb-1">${e(__(req, 'auth_id_lbl'))}</label>
          <input
            type="text"
            dir="ltr"
            id="identifier"
            name="identifier"
            required
            value="${e(identifierVal)}"
            placeholder="${e(__(req, 'auth_id_ph'))}"
            class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white"
          />
        </div>

        <div>
          <label for="password" class="block text-xs font-bold text-slate-700 mb-1">${e(__(req, 'auth_pwd_lbl'))}</label>
          <input
            type="password"
            id="password"
            name="password"
            required
            placeholder="${e(__(req, 'auth_pwd_ph'))}"
            class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white"
          />
        </div>

        <button
          type="submit"
          class="w-full py-3.5 bg-gradient-to-r from-teal-600 to-teal-800 hover:from-teal-700 hover:to-teal-900 text-white font-bold text-xs rounded-xl shadow-lg shadow-teal-700/20 transition flex items-center justify-center gap-2"
        >
          <i data-lucide="log-in" class="w-4 h-4"></i>
          <span>${e(__(req, 'auth_signin_btn'))}</span>
        </button>
      </form>

      <div class="mt-6 pt-5 border-t border-slate-100 text-center text-xs text-slate-600 space-y-2">
        <p>
          ${e(__(req, 'auth_new_pat'))}
          <a href="/auth/register" class="text-teal-700 font-bold hover:underline">${e(__(req, 'auth_reg_link'))}</a>
        </p>
      </div>
    </div>
  </div>
</section>`;

  return renderPage(req, res, { pageTitle, siteSettings, bodyHtml });
}

router.get('/login', async (req, res) => {
  if (isLoggedIn(req)) {
    return res.redirect(dashboardUrlForRole(currentUser(req).role));
  }
  const roleParam = ['patient', 'doctor', 'admin'].includes(req.query?.role) ? req.query.role : 'patient';
  return renderLoginView(req, res, { selectedRole: roleParam });
});

router.post('/login', async (req, res) => {
  if (isLoggedIn(req)) {
    return res.redirect(dashboardUrlForRole(currentUser(req).role));
  }
  if (!verifyCsrfToken(req)) {
    return res.status(403).send(e(__(req, 'err_csrf')));
  }

  const identifierVal = String(req.body?.identifier || '').trim();
  const password = String(req.body?.password || '');
  const selectedRole = String(req.body?.portal_role || 'all');

  if (!identifierVal || !password) {
    return renderLoginView(req, res, { error: __(req, 'err_login_empty'), identifierVal, selectedRole });
  }

  try {
    const user = await db.queryOne(
      `SELECT u.* FROM users u
       LEFT JOIN patients p ON p.user_id = u.id
       WHERE u.email = ? OR u.phone = ? OR p.mr_number = ?
       LIMIT 1`,
      [identifierVal, identifierVal, identifierVal]
    );

    if (!user || !(await verifyPassword(password, user.password_hash))) {
      return renderLoginView(req, res, { error: __(req, 'err_login_invalid'), identifierVal, selectedRole });
    }
    if (user.status !== 'active') {
      return renderLoginView(req, res, { error: __(req, 'err_acct_inactive'), identifierVal, selectedRole });
    }
    if (selectedRole !== 'all' && ['patient', 'doctor', 'admin'].includes(selectedRole) && user.role !== selectedRole) {
      const roleName = __(req, `role_${user.role}`, user.role);
      const errMsg = isUrdu(req)
        ? `یہ اکاؤنٹ ${roleName} پورٹل سے تعلق رکھتا ہے۔ براہِ کرم درست پورٹل منتخب کریں۔`
        : `This account belongs to the ${roleName} portal. Please select the correct portal tab.`;
      return renderLoginView(req, res, { error: errMsg, identifierVal, selectedRole });
    }

    await loginUserSession(req, user);
    setFlash(req, 'success', `${__(req, 'welcome')}, ${user.full_name}!`);
    return res.redirect(dashboardUrlForRole(user.role));
  } catch (err) {
    console.error('[Login Error]', err);
    return renderLoginView(req, res, { error: 'Authentication error occurred.', identifierVal, selectedRole });
  }
});

async function renderRegisterView(req, res, { errors = [], form = {} }) {
  const siteSettings = await getSiteSettings();
  const pageTitle = isUrdu(req) ? 'مریض رجسٹریشن — ہیلتھ اینڈ کیئر' : 'Patient Registration — Health and Care';
  const f = {
    full_name: form.full_name || '',
    email: form.email || '',
    phone: form.phone || '',
    gender: form.gender || 'Male',
    dob: form.dob || '',
    blood_group: form.blood_group || '',
    address: form.address || '',
  };

  const bodyHtml = `
<section class="py-12 px-4 sm:px-6 lg:px-8 mesh-gradient-hero">
  <div class="max-w-xl mx-auto">
    <div class="bg-white rounded-3xl shadow-2xl border border-slate-200/80 p-7 sm:p-9">
      <div class="text-center mb-6">
        <span class="px-3 py-1 bg-teal-50 text-teal-800 text-xs font-bold rounded-full border border-teal-200">
          ${e(__(req, 'reg_badge'))}
        </span>
        <h1 class="text-2xl font-extrabold text-slate-900 mt-3">${e(__(req, 'reg_title'))}</h1>
        <p class="text-xs text-slate-500 mt-1">${e(__(req, 'reg_sub'))}</p>
      </div>

      ${
        errors.length > 0
          ? `<div class="mb-5 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs space-y-1">
               ${errors.map((err) => `<p class="flex items-center gap-1.5 font-semibold"><i data-lucide="alert-triangle" class="w-3.5 h-3.5"></i> ${e(err)}</p>`).join('')}
             </div>`
          : ''
      }

      <form method="POST" action="/auth/register" class="space-y-4">
        ${csrfField(req)}

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">${e(__(req, 'reg_name'))}</label>
            <input type="text" dir="auto" name="full_name" required value="${e(f.full_name)}" placeholder="${e(__(req, 'reg_name_ph'))}" class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-teal-500" />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">${e(__(req, 'reg_phone'))}</label>
            <input type="tel" dir="ltr" name="phone" required value="${e(f.phone)}" placeholder="${e(__(req, 'reg_phone_ph'))}" class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-teal-500" />
          </div>
        </div>

        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">${e(__(req, 'reg_email'))}</label>
          <input type="email" dir="ltr" name="email" required value="${e(f.email)}" placeholder="${e(__(req, 'reg_email_ph'))}" class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-teal-500" />
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">${e(__(req, 'reg_gender'))}</label>
            <select name="gender" class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-teal-500">
              <option value="Male" ${f.gender === 'Male' ? 'selected' : ''}>${e(__(req, 'gender_male'))}</option>
              <option value="Female" ${f.gender === 'Female' ? 'selected' : ''}>${e(__(req, 'gender_female'))}</option>
              <option value="Other" ${f.gender === 'Other' ? 'selected' : ''}>${e(__(req, 'gender_other'))}</option>
            </select>
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">${e(__(req, 'reg_dob'))}</label>
            <input type="date" name="dob" value="${e(f.dob)}" class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-teal-500" />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">${e(__(req, 'reg_blood'))}</label>
            <select name="blood_group" class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-teal-500" dir="ltr">
              <option value="">${e(__(req, 'select_opt'))}</option>
              ${['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']
                .map((bg) => `<option value="${e(bg)}" ${f.blood_group === bg ? 'selected' : ''}>${e(bg)}</option>`)
                .join('')}
            </select>
          </div>
        </div>

        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">${e(__(req, 'reg_address'))}</label>
          <input type="text" dir="auto" name="address" value="${e(f.address)}" placeholder="${e(__(req, 'reg_address_ph'))}" class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-teal-500" />
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">${e(__(req, 'reg_pwd'))}</label>
            <input type="password" name="password" required minlength="6" placeholder="••••••••" class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-teal-500" />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">${e(__(req, 'reg_cfmpwd'))}</label>
            <input type="password" name="confirm_password" required minlength="6" placeholder="••••••••" class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-teal-500" />
          </div>
        </div>

        <button type="submit" class="w-full py-3.5 bg-gradient-to-r from-teal-600 to-teal-800 hover:from-teal-700 hover:to-teal-900 text-white font-bold text-xs rounded-xl shadow-lg shadow-teal-700/20 transition flex items-center justify-center gap-2">
          <i data-lucide="user-plus" class="w-4 h-4"></i>
          <span>${e(__(req, 'reg_submit'))}</span>
        </button>
      </form>

      <p class="text-xs text-slate-500 text-center mt-5">
        ${e(__(req, 'reg_already'))}
        <a href="/auth/login" class="text-teal-700 font-bold hover:underline">${e(__(req, 'reg_signin_link'))}</a>
      </p>
    </div>
  </div>
</section>`;

  return renderPage(req, res, { pageTitle, siteSettings, bodyHtml });
}

router.get('/register', async (req, res) => {
  if (isLoggedIn(req)) {
    return res.redirect(dashboardUrlForRole(currentUser(req).role));
  }
  return renderRegisterView(req, res, {});
});

router.post('/register', async (req, res) => {
  if (isLoggedIn(req)) {
    return res.redirect(dashboardUrlForRole(currentUser(req).role));
  }
  if (!verifyCsrfToken(req)) {
    return res.status(403).send(e(__(req, 'err_csrf')));
  }

  const form = {
    full_name: String(req.body?.full_name || '').trim(),
    email: String(req.body?.email || '').trim(),
    phone: String(req.body?.phone || '').trim(),
    gender: ['Male', 'Female', 'Other'].includes(req.body?.gender) ? req.body.gender : 'Male',
    dob: String(req.body?.dob || '').trim(),
    blood_group: String(req.body?.blood_group || '').trim(),
    address: String(req.body?.address || '').trim(),
  };
  const password = String(req.body?.password || '');
  const confirmPassword = String(req.body?.confirm_password || '');

  const errors = [];
  if (form.full_name.length < 2) errors.push(__(req, 'err_req_name'));
  if (!isValidEmail(form.email)) errors.push(__(req, 'err_req_email'));
  if (form.phone.length < 7) errors.push(__(req, 'err_req_phone'));
  if (password.length < 6) errors.push(__(req, 'err_pwd_short'));
  if (password !== confirmPassword) errors.push(__(req, 'err_pwd_mismatch'));

  if (errors.length === 0) {
    try {
      const exists = await db.queryOne('SELECT id FROM users WHERE email = ? LIMIT 1', [form.email]);
      if (exists) {
        errors.push(__(req, 'err_email_exists'));
      } else {
        const hash = await hashPassword(password);
        const { newUser, mrNumber } = await db.withTransaction(async (conn) => {
          const [uRes] = await conn.execute(
            `INSERT INTO users (full_name, email, phone, password_hash, role, status)
             VALUES (?, ?, ?, ?, 'patient', 'active')`,
            [form.full_name, form.email, form.phone, hash]
          );
          const userId = Number(uRes.insertId);
          const mr = `HC-MR-${1000 + userId}`;

          await conn.execute(
            `INSERT INTO patients (user_id, mr_number, date_of_birth, gender, blood_group, address)
             VALUES (?, ?, ?, ?, ?, ?)`,
            [userId, mr, form.dob || null, form.gender, form.blood_group || null, form.address || null]
          );

          const [uRows] = await conn.execute('SELECT * FROM users WHERE id = ? LIMIT 1', [userId]);
          return { newUser: uRows[0], mrNumber: mr };
        });

        await loginUserSession(req, newUser);
        const regMsg = isUrdu(req)
          ? `رجسٹریشن کامیاب! آپ کا ایم آر نمبر: ${mrNumber}`
          : `Registration successful! Your MR Number is ${mrNumber}.`;
        setFlash(req, 'success', regMsg);
        return res.redirect('/patient/dashboard');
      }
    } catch (err) {
      console.error('[Register Error]', err);
      errors.push(
        isUrdu(req)
          ? 'اس وقت رجسٹریشن مکمل نہیں ہو سکی۔ براہِ کرم دوبارہ کوشش کریں۔'
          : 'Unable to complete registration right now. Please try again.'
      );
    }
  }

  return renderRegisterView(req, res, { errors, form });
});

function handleLogout(req, res) {
  if (req.method === 'POST' && !verifyCsrfToken(req)) {
    return res.status(403).send(e(__(req, 'err_csrf')));
  }
  const ur = isUrdu(req);
  return req.session.destroy(() => {
    res.clearCookie('HC_PORTAL_SESS');
    res.redirect(`/auth/login?logged_out=${ur ? 'ur' : 'en'}`);
  });
}

router.post('/logout', handleLogout);
router.get('/logout', handleLogout);

module.exports = router;
