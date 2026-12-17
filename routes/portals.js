/**
 * Health and Care — Patient & Doctor Workspace Dashboards
 * Replaces: patient/dashboard.php, doctor/dashboard.php
 */

const express = require('express');
const db = require('../config/database');
const { __, isUrdu, statusLabel, deptLabel } = require('../includes/i18n');
const {
  e,
  csrfField,
  verifyCsrfToken,
  requireRole,
  currentUser,
  setFlash,
  verifyPassword,
  hashPassword,
  getSiteSettings,
} = require('../includes/auth');
const { renderPage } = require('../includes/layout');

const router = express.Router();

function todayYmd() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function statusBadgeClass(st) {
  switch (st) {
    case 'Approved':
      return 'bg-emerald-100 text-emerald-800 border-emerald-200';
    case 'Completed':
      return 'bg-teal-100 text-teal-800 border-teal-200';
    case 'Rejected':
      return 'bg-rose-100 text-rose-800 border-rose-200';
    case 'Cancelled':
      return 'bg-slate-200 text-slate-700 border-slate-300';
    default:
      return 'bg-amber-100 text-amber-800 border-amber-200';
  }
}

async function ensurePatientProfile(req, user) {
  let patient = await db.queryOne(
    `SELECT p.*, u.full_name, u.email, u.phone
     FROM patients p
     INNER JOIN users u ON u.id = p.user_id
     WHERE u.id = ? LIMIT 1`,
    [user.id]
  );

  if (!patient) {
    const mr = `HC-MR-${1000 + Number(user.id)}`;
    await db.execute('INSERT INTO patients (user_id, mr_number) VALUES (?, ?)', [user.id, mr]);
    patient = await db.queryOne(
      `SELECT p.*, u.full_name, u.email, u.phone
       FROM patients p
       INNER JOIN users u ON u.id = p.user_id
       WHERE u.id = ? LIMIT 1`,
      [user.id]
    );
  }
  req.session.user.patient_id = Number(patient.id);
  req.session.user.mr_number = patient.mr_number;
  return patient;
}

// ======================= PATIENT DASHBOARD =======================
router.get('/patient/dashboard', requireRole(['patient']), async (req, res) => {
  const user = currentUser(req);
  const patient = await ensurePatientProfile(req, user);
  const patientId = Number(patient.id);
  const siteSettings = await getSiteSettings();
  const ur = isUrdu(req);
  const alignTable = ur ? 'text-right' : 'text-left';
  const alignEnd = ur ? 'text-left' : 'text-right';

  const allAppointments = await db.queryAll(
    `SELECT a.*, d.full_name AS doctor_name, d.title AS doctor_title, d.fee_display
     FROM appointments a
     INNER JOIN doctors d ON d.id = a.doctor_id
     WHERE a.patient_id = ? OR a.patient_email = ?
     ORDER BY a.appointment_date DESC, a.id DESC`,
    [patientId, patient.email]
  );

  const upcoming = allAppointments.filter((a) => ['Pending', 'Approved'].includes(a.status));
  const history = allAppointments.filter((a) => ['Completed', 'Rejected', 'Cancelled'].includes(a.status));

  const records = await db.queryAll(
    `SELECT mr.*, d.full_name AS doctor_name, d.department, a.token_code
     FROM medical_records mr
     INNER JOIN doctors d ON d.id = mr.doctor_id
     LEFT JOIN appointments a ON a.id = mr.appointment_id
     WHERE mr.patient_id = ?
     ORDER BY mr.created_at DESC`,
    [patientId]
  );

  const pageTitle = ur ? 'مریض ڈیش بورڈ — ہیلتھ اینڈ کیئر' : 'Patient Dashboard — Health and Care';

  const bodyHtml = `
<section class="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
  <div class="bg-gradient-to-r from-teal-900 to-slate-900 text-white rounded-3xl p-6 sm:p-8 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xl">
    <div>
      <span class="px-3 py-1 rounded-full bg-teal-500/20 border border-teal-400/30 text-teal-200 text-[11px] font-bold uppercase tracking-wider">
        ${e(__(req, 'pat_portal'))} • MR# <span dir="ltr">${e(patient.mr_number)}</span>
      </span>
      <h1 class="text-2xl sm:text-3xl font-extrabold mt-2">${e(__(req, 'welcome'))}, ${e(patient.full_name)}</h1>
      <p class="text-xs text-slate-300 mt-1" dir="ltr">${e(patient.email)} • ${e(patient.phone)}</p>
    </div>
    <div class="flex flex-wrap gap-3">
      <a href="/appointments" class="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs rounded-xl shadow transition flex items-center gap-1.5">
        <i data-lucide="calendar-plus" class="w-4 h-4"></i>
        <span>${e(__(req, 'book_new_appt'))}</span>
      </a>
      <a href="#profile" class="px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white font-bold text-xs rounded-xl transition">
        ${e(__(req, 'manage_profile'))}
      </a>
    </div>
  </div>

  <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
    <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
      <p class="text-xs font-semibold text-slate-500">${e(__(req, 'total_bookings'))}</p>
      <p class="text-2xl font-extrabold text-slate-900 mt-1">${allAppointments.length}</p>
    </div>
    <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
      <p class="text-xs font-semibold text-slate-500">${e(__(req, 'active_upcoming'))}</p>
      <p class="text-2xl font-extrabold text-teal-700 mt-1">${upcoming.length}</p>
    </div>
    <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
      <p class="text-xs font-semibold text-slate-500">${e(__(req, 'past_history'))}</p>
      <p class="text-2xl font-extrabold text-slate-800 mt-1">${history.length}</p>
    </div>
    <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
      <p class="text-xs font-semibold text-slate-500">${e(__(req, 'medical_records'))}</p>
      <p class="text-2xl font-extrabold text-emerald-600 mt-1">${records.length}</p>
    </div>
  </div>

  <div class="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 mb-8">
    <h2 class="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
      <i data-lucide="calendar-clock" class="w-5 h-5 text-teal-600"></i>
      ${e(__(req, 'my_appts'))}
    </h2>
    ${
      upcoming.length === 0
        ? `<p class="text-xs text-slate-500 py-4">${e(__(req, 'no_active_appts'))}</p>`
        : `<div class="overflow-x-auto">
             <table class="w-full ${alignTable} text-xs">
               <thead>
                 <tr class="border-b border-slate-200 text-slate-500 uppercase text-[11px]">
                   <th class="py-3 px-3">${e(__(req, 'token_col'))}</th>
                   <th class="py-3 px-3">${e(__(req, 'doctor_col'))} &amp; ${e(__(req, 'dept_lbl'))}</th>
                   <th class="py-3 px-3">${e(__(req, 'schedule_col'))}</th>
                   <th class="py-3 px-3">${e(__(req, 'appt_visit_mode'))}</th>
                   <th class="py-3 px-3">${e(__(req, 'status_col'))}</th>
                   <th class="py-3 px-3">${e(ur ? 'ڈاکٹر کے نوٹس' : 'Doctor Notes')}</th>
                   <th class="py-3 px-3 ${alignEnd}">${e(__(req, 'actions_col'))}</th>
                 </tr>
               </thead>
               <tbody class="divide-y divide-slate-100">
                 ${upcoming
                   .map(
                     (a) => `
                   <tr class="hover:bg-slate-50/70">
                     <td class="py-3.5 px-3 font-mono font-bold text-teal-700" dir="ltr">${e(a.token_code)}</td>
                     <td class="py-3.5 px-3">
                       <p class="font-bold text-slate-900">${e(a.doctor_name)}</p>
                       <p class="text-[11px] text-slate-500">${e(deptLabel(req, a.department))} • <span dir="ltr">${e(a.fee_display)}</span></p>
                     </td>
                     <td class="py-3.5 px-3 font-semibold text-slate-800" dir="ltr">${e(a.appointment_date)}<br><span class="text-teal-700">${e(a.appointment_time)}</span></td>
                     <td class="py-3.5 px-3 text-slate-600">${e(a.visit_type)}</td>
                     <td class="py-3.5 px-3">
                       <span class="px-2.5 py-1 rounded-full text-[11px] font-bold border ${statusBadgeClass(a.status)}">${e(statusLabel(req, a.status))}</span>
                     </td>
                     <td class="py-3.5 px-3 text-slate-600 max-w-xs">${e(a.doctor_notes || (ur ? 'ڈاکٹر کے معائنے کی منتظر' : 'Awaiting doctor review'))}</td>
                     <td class="py-3.5 px-3 ${alignEnd}">
                       <form method="POST" action="/patient/dashboard" onsubmit="return confirm(${e(JSON.stringify(__(req, 'cancel_confirm')))});">
                         ${csrfField(req)}
                         <input type="hidden" name="action" value="cancel_appointment" />
                         <input type="hidden" name="appointment_id" value="${Number(a.id)}" />
                         <button type="submit" class="px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-[11px] border border-rose-200 transition">
                           ${e(__(req, 'btn_cancel'))}
                         </button>
                       </form>
                     </td>
                   </tr>`
                   )
                   .join('')}
               </tbody>
             </table>
           </div>`
    }
  </div>

  <div class="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 mb-8">
    <h2 class="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
      <i data-lucide="history" class="w-5 h-5 text-slate-600"></i>
      ${e(__(req, 'appt_history'))}
    </h2>
    ${
      history.length === 0
        ? `<p class="text-xs text-slate-500 py-3">${e(__(req, 'no_past_appts'))}</p>`
        : `<div class="overflow-x-auto">
             <table class="w-full ${alignTable} text-xs">
               <thead>
                 <tr class="border-b border-slate-200 text-slate-500 uppercase text-[11px]">
                   <th class="py-3 px-3">${e(__(req, 'token_col'))}</th>
                   <th class="py-3 px-3">${e(__(req, 'doctor_col'))}</th>
                   <th class="py-3 px-3">${e(__(req, 'schedule_col'))}</th>
                   <th class="py-3 px-3">${e(__(req, 'status_col'))}</th>
                   <th class="py-3 px-3">${e(ur ? 'نوٹس / علامات' : 'Notes / Symptoms')}</th>
                 </tr>
               </thead>
               <tbody class="divide-y divide-slate-100">
                 ${history
                   .map(
                     (h) => `
                   <tr>
                     <td class="py-3 px-3 font-mono font-bold text-slate-700" dir="ltr">${e(h.token_code)}</td>
                     <td class="py-3 px-3 font-semibold text-slate-900">${e(h.doctor_name)} <span class="text-slate-400">(${e(deptLabel(req, h.department))})</span></td>
                     <td class="py-3 px-3 text-slate-600" dir="ltr">${e(h.appointment_date)} • ${e(h.appointment_time)}</td>
                     <td class="py-3 px-3"><span class="px-2.5 py-1 rounded-full text-[11px] font-bold border ${statusBadgeClass(h.status)}">${e(statusLabel(req, h.status))}</span></td>
                     <td class="py-3 px-3 text-slate-500">${e(h.doctor_notes || h.message || '-')}</td>
                   </tr>`
                   )
                   .join('')}
               </tbody>
             </table>
           </div>`
    }
  </div>

  <div class="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 mb-8">
    <h2 class="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
      <i data-lucide="file-text" class="w-5 h-5 text-emerald-600"></i>
      ${e(__(req, 'my_records'))}
    </h2>
    ${
      records.length === 0
        ? `<p class="text-xs text-slate-500 py-3">${e(__(req, 'no_records_yet'))}</p>`
        : `<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
             ${records
               .map(
                 (r) => `
               <div class="p-5 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-2">
                 <div class="flex items-center justify-between">
                   <span class="font-bold text-teal-800">${e(r.diagnosis)}</span>
                   <span class="text-[11px] text-slate-400" dir="ltr">${e(String(r.created_at || '').slice(0, 10))}</span>
                 </div>
                 <p class="text-slate-600"><strong>${e(__(req, 'doctor_col'))}:</strong> ${e(r.doctor_name)} (${e(deptLabel(req, r.department))})</p>
                 <p class="text-slate-700 bg-white p-3 rounded-xl border border-slate-200"><strong>${e(__(req, 'prescription_lbl'))}:</strong> ${e(r.prescription)}</p>
                 ${r.lab_tests_recommended ? `<p class="text-slate-600"><strong>${e(__(req, 'lab_notes_lbl'))}:</strong> ${e(r.lab_tests_recommended)}</p>` : ''}
                 <p class="text-[11px] text-slate-500" dir="ltr">BP: ${e(r.vitals_bp || '-')} • Temp: ${e(r.vitals_temp || '-')} • Follow-up: ${e(r.follow_up_date || '-')}</p>
               </div>`
               )
               .join('')}
           </div>`
    }
  </div>

  <div id="profile" class="grid grid-cols-1 lg:grid-cols-12 gap-8">
    <div class="lg:col-span-7 bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
      <h2 class="text-lg font-bold text-slate-900 mb-4">${e(__(req, 'profile_mgmt'))}</h2>
      <form method="POST" action="/patient/dashboard" class="space-y-4">
        ${csrfField(req)}
        <input type="hidden" name="action" value="update_profile" />
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">${e(__(req, 'reg_name'))}</label>
            <input type="text" name="full_name" required value="${e(patient.full_name)}" class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs" />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">${e(__(req, 'reg_phone'))}</label>
            <input type="tel" name="phone" required value="${e(patient.phone)}" class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs" />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">${e(__(req, 'reg_dob'))}</label>
            <input type="date" name="date_of_birth" value="${e(patient.date_of_birth)}" class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs" />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">${e(__(req, 'reg_gender'))}</label>
            <select name="gender" class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs">
              ${[
                ['Male', __(req, 'gender_male')],
                ['Female', __(req, 'gender_female')],
                ['Other', __(req, 'gender_other')],
              ]
                .map(([gv, gl]) => `<option value="${gv}" ${patient.gender === gv ? 'selected' : ''}>${e(gl)}</option>`)
                .join('')}
            </select>
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">${e(__(req, 'reg_blood'))}</label>
            <input type="text" name="blood_group" value="${e(patient.blood_group)}" placeholder="B+" class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs" dir="ltr" />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">${e(__(req, 'emergency_contact_lbl'))}</label>
            <input type="text" name="emergency_contact" value="${e(patient.emergency_contact)}" class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs" />
          </div>
        </div>
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">${e(__(req, 'reg_address'))}</label>
          <input type="text" name="address" value="${e(patient.address)}" class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs" />
        </div>
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">${e(__(req, 'allergies_lbl'))}</label>
          <input type="text" name="allergies" value="${e(patient.allergies)}" class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs" />
        </div>
        <button type="submit" class="px-6 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs rounded-xl transition">${e(__(req, 'save_profile'))}</button>
      </form>
    </div>

    <div class="lg:col-span-5 space-y-6">
      <div class="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
        <h3 class="text-base font-bold text-slate-900 mb-3">${e(__(req, 'change_pwd'))}</h3>
        <form method="POST" action="/patient/dashboard" class="space-y-3">
          ${csrfField(req)}
          <input type="hidden" name="action" value="change_password" />
          <input type="password" name="current_password" required placeholder="${e(__(req, 'cur_pwd'))}" class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs" />
          <input type="password" name="new_password" required minlength="6" placeholder="${e(__(req, 'new_pwd'))}" class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs" />
          <input type="password" name="confirm_password" required minlength="6" placeholder="${e(__(req, 'cfm_new_pwd'))}" class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs" />
          <button type="submit" class="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl transition">${e(__(req, 'update_pwd_btn'))}</button>
        </form>
      </div>

      <div id="feedback" class="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
        <h3 class="text-base font-bold text-slate-900 mb-3">${e(__(req, 'leave_feedback'))}</h3>
        <form method="POST" action="/patient/dashboard" class="space-y-3">
          ${csrfField(req)}
          <input type="hidden" name="action" value="submit_feedback" />
          <div class="grid grid-cols-2 gap-2">
            <select name="department" class="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs">
              <option value="general">${e(deptLabel(req, 'General Medicine'))}</option>
              <option value="cardiology">${e(deptLabel(req, 'Cardiology'))}</option>
              <option value="orthopedics">${e(deptLabel(req, 'Orthopedics'))}</option>
              <option value="pediatrics">${e(deptLabel(req, 'Pediatrics'))}</option>
              <option value="telehealth">${e(deptLabel(req, 'Telehealth / General'))}</option>
            </select>
            <select name="rating" class="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs">
              <option value="5">${e(ur ? '5 ستارے' : '5 Stars')}</option>
              <option value="4">${e(ur ? '4 ستارے' : '4 Stars')}</option>
              <option value="3">${e(ur ? '3 ستارے' : '3 Stars')}</option>
            </select>
          </div>
          <input type="text" name="treatment" placeholder="${e(__(req, 'treatment_lbl'))}" class="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs" />
          <textarea name="comments" rows="2" required placeholder="${e(__(req, 'comments_lbl'))}" class="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"></textarea>
          <button type="submit" class="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl transition">${e(__(req, 'submit_feedback_btn'))}</button>
        </form>
      </div>
    </div>
  </div>
</section>`;

  return renderPage(req, res, { pageTitle, siteSettings, bodyHtml });
});

router.post('/patient/dashboard', requireRole(['patient']), async (req, res) => {
  if (!verifyCsrfToken(req)) {
    return res.status(403).send(e(__(req, 'err_csrf')));
  }
  const user = currentUser(req);
  const patient = await ensurePatientProfile(req, user);
  const patientId = Number(patient.id);
  const ur = isUrdu(req);
  const action = String(req.body?.action || '');

  if (action === 'cancel_appointment') {
    const apptId = Number.parseInt(req.body?.appointment_id || '0', 10) || 0;
    const [upd] = await db.execute(
      `UPDATE appointments SET status = 'Cancelled'
       WHERE id = ? AND (patient_id = ? OR patient_email = ?) AND status IN ('Pending', 'Approved')`,
      [apptId, patientId, user.email]
    );
    if (upd.affectedRows > 0) {
      setFlash(req, 'success', ur ? 'اپائنٹمنٹ کامیابی سے منسوخ کر دی گئی۔' : 'Appointment cancelled successfully.');
    } else {
      setFlash(req, 'error', ur ? 'یہ اپائنٹمنٹ منسوخ نہیں کی جا سکتی۔' : 'Cannot cancel this appointment.');
    }
    return res.redirect('/patient/dashboard');
  }

  if (action === 'update_profile') {
    const fullName = String(req.body?.full_name || '').trim();
    const phone = String(req.body?.phone || '').trim();
    const dob = String(req.body?.date_of_birth || '').trim();
    const gender = ['Male', 'Female', 'Other'].includes(req.body?.gender) ? req.body.gender : null;
    const blood = String(req.body?.blood_group || '').trim();
    const address = String(req.body?.address || '').trim();
    const emerg = String(req.body?.emergency_contact || '').trim();
    const allergies = String(req.body?.allergies || '').trim();

    if (fullName.length < 2) {
      setFlash(req, 'error', __(req, 'err_req_name'));
    } else {
      await db.withTransaction(async (conn) => {
        await conn.execute('UPDATE users SET full_name = ?, phone = ? WHERE id = ?', [fullName, phone, user.id]);
        await conn.execute(
          'UPDATE patients SET date_of_birth = ?, gender = ?, blood_group = ?, address = ?, emergency_contact = ?, allergies = ? WHERE id = ?',
          [dob || null, gender, blood || null, address || null, emerg || null, allergies || null, patientId]
        );
      });
      req.session.user.full_name = fullName;
      req.session.user.phone = phone;
      setFlash(
        req,
        'success',
        ur ? 'آپ کی مریض پروفائل کامیابی سے اپ ڈیٹ کر دی گئی۔' : 'Your patient profile has been updated.'
      );
    }
    return res.redirect('/patient/dashboard#profile');
  }

  if (action === 'change_password') {
    const cur = String(req.body?.current_password || '');
    const nextPwd = String(req.body?.new_password || '');
    const cfm = String(req.body?.confirm_password || '');
    const uRow = await db.queryOne('SELECT password_hash FROM users WHERE id = ?', [user.id]);

    if (!(await verifyPassword(cur, uRow?.password_hash))) {
      setFlash(req, 'error', ur ? 'موجودہ پاس ورڈ درست نہیں ہے۔' : 'Current password is incorrect.');
    } else if (nextPwd.length < 6 || nextPwd !== cfm) {
      setFlash(
        req,
        'error',
        ur ? 'نیا پاس ورڈ کم از کم 6 حروف کا ہو اور تصدیق سے مطابقت رکھتا ہو۔' : 'New password must be at least 6 characters and match confirmation.'
      );
    } else {
      const hash = await hashPassword(nextPwd);
      await db.execute('UPDATE users SET password_hash = ? WHERE id = ?', [hash, user.id]);
      setFlash(req, 'success', ur ? 'پاس ورڈ کامیابی سے تبدیل کر دیا گیا۔' : 'Password changed securely.');
    }
    return res.redirect('/patient/dashboard#profile');
  }

  if (action === 'submit_feedback') {
    const dept = String(req.body?.department || 'general').trim();
    const rating = Math.max(1, Math.min(5, Number.parseInt(req.body?.rating || '5', 10) || 5));
    const treatment = String(req.body?.treatment || 'OPD Consultation').trim();
    const comments = String(req.body?.comments || '').trim();
    if (comments.length >= 5) {
      await db.execute(
        `INSERT INTO feedback (patient_id, patient_name, patient_role, department, rating, treatment, recovery_time, comments, is_approved)
         VALUES (?, ?, 'Verified Patient • Kot Sultan', ?, ?, ?, 'Verified Review', ?, 1)`,
        [patientId, patient.full_name, dept, rating, treatment, comments]
      );
      setFlash(req, 'success', __(req, 'msg_feedback_saved'));
    } else {
      setFlash(req, 'error', ur ? 'براہِ کرم اپنی رائے تفصیل سے درج کریں۔' : 'Please enter your feedback comments.');
    }
    return res.redirect('/patient/dashboard#feedback');
  }

  return res.redirect('/patient/dashboard');
});

// ======================= DOCTOR DASHBOARD =======================
async function loadDoctorProfile(req, user) {
  const doctor = await db.queryOne('SELECT * FROM doctors WHERE user_id = ? LIMIT 1', [user.id]);
  if (doctor) {
    req.session.user.doctor_id = Number(doctor.id);
  }
  return doctor;
}

router.get('/doctor/dashboard', requireRole(['doctor']), async (req, res) => {
  const user = currentUser(req);
  const doctor = await loadDoctorProfile(req, user);
  const ur = isUrdu(req);

  if (!doctor) {
    setFlash(
      req,
      'error',
      ur
        ? 'اس اکاؤنٹ سے ڈاکٹر پروفائل منسلک نہیں ہے۔ انتظامیہ سے رابطہ کریں۔'
        : 'Doctor profile not linked to this account. Contact administrator.'
    );
    return res.redirect('/');
  }

  const doctorId = Number(doctor.id);
  const statusFilter = String(req.query?.status || 'all');
  let sql = `SELECT a.*, p.mr_number, p.gender, p.blood_group, p.allergies, p.date_of_birth
             FROM appointments a
             LEFT JOIN patients p ON p.id = a.patient_id
             WHERE a.doctor_id = ?`;
  const params = [doctorId];
  if (['Pending', 'Approved', 'Rejected', 'Completed', 'Cancelled'].includes(statusFilter)) {
    sql += ' AND a.status = ?';
    params.push(statusFilter);
  }
  sql += ' ORDER BY a.appointment_date ASC, a.id DESC';

  const [appointments, statRows, siteSettings] = await Promise.all([
    db.queryAll(sql, params),
    db.queryAll('SELECT status, COUNT(*) AS cnt FROM appointments WHERE doctor_id = ? GROUP BY status', [doctorId]),
    getSiteSettings(),
  ]);

  const counts = { Pending: 0, Approved: 0, Completed: 0, Total: 0 };
  for (const sr of statRows) {
    counts[sr.status] = Number(sr.cnt);
    counts.Total += Number(sr.cnt);
  }

  const today = todayYmd();
  const pageTitle = ur ? 'ڈاکٹر ڈیش بورڈ — ہیلتھ اینڈ کیئر' : 'Doctor Dashboard — Health and Care';

  const filterTabs = {
    all: __(req, 'all_option'),
    Pending: __(req, 'status_Pending'),
    Approved: __(req, 'status_Approved'),
    Completed: __(req, 'status_Completed'),
    Rejected: __(req, 'status_Rejected'),
  };

  const bodyHtml = `
<section class="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
  <div class="bg-gradient-to-r from-teal-900 to-slate-900 text-white rounded-3xl p-6 sm:p-8 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xl">
    <div class="flex items-center gap-4">
      <img src="/${e(String(doctor.avatar).replace(/^\/+/, ''))}" alt="${e(doctor.full_name)}" class="w-16 h-16 rounded-2xl object-cover border-2 border-teal-400" onerror="this.src='/images/dr-tariq.jpg'" />
      <div>
        <span class="px-2.5 py-0.5 rounded-full bg-teal-500/20 border border-teal-400/30 text-teal-200 text-[11px] font-bold uppercase">
          ${e(__(req, 'doc_workspace'))} • ${e(deptLabel(req, doctor.department))}
        </span>
        <h1 class="text-2xl font-extrabold mt-1">${e(doctor.full_name)}</h1>
        <p class="text-xs text-slate-300">${e(doctor.title)} • <span dir="ltr">${e(doctor.working_days)} (${e(doctor.working_hours)})</span></p>
      </div>
    </div>
    <a href="#availability" class="px-5 py-2.5 bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs rounded-xl transition self-start md:self-auto">
      ${e(__(req, 'manage_avail'))}
    </a>
  </div>

  <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
    <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
      <p class="text-xs font-semibold text-slate-500">${e(__(req, 'total_assigned'))}</p>
      <p class="text-2xl font-extrabold text-slate-900 mt-1">${counts.Total}</p>
    </div>
    <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
      <p class="text-xs font-semibold text-amber-600">${e(__(req, 'pending_review'))}</p>
      <p class="text-2xl font-extrabold text-amber-600 mt-1">${counts.Pending || 0}</p>
    </div>
    <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
      <p class="text-xs font-semibold text-emerald-600">${e(__(req, 'kpi_approved'))}</p>
      <p class="text-2xl font-extrabold text-emerald-600 mt-1">${counts.Approved || 0}</p>
    </div>
    <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
      <p class="text-xs font-semibold text-teal-700">${e(__(req, 'kpi_completed'))}</p>
      <p class="text-2xl font-extrabold text-teal-700 mt-1">${counts.Completed || 0}</p>
    </div>
  </div>

  <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
    <h2 class="text-lg font-bold text-slate-900">${e(__(req, 'assigned_queue'))}</h2>
    <div class="flex flex-wrap gap-2">
      ${Object.entries(filterTabs)
        .map(
          ([fk, fl]) => `
        <a href="?status=${encodeURIComponent(fk)}" class="px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${statusFilter === fk ? 'bg-teal-700 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'}">
          ${e(fl)}
        </a>`
        )
        .join('')}
    </div>
  </div>

  <div class="space-y-4 mb-10">
    ${
      appointments.length === 0
        ? `<div class="bg-white rounded-2xl p-8 border border-slate-200 text-center text-xs text-slate-500">
             ${e(__(req, 'no_assigned_appts'))}
           </div>`
        : appointments
            .map(
              (a) => `
          <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div class="space-y-1.5">
                <div class="flex flex-wrap items-center gap-2">
                  <span class="font-mono text-xs font-bold px-2.5 py-0.5 rounded bg-teal-50 text-teal-800 border border-teal-200" dir="ltr">${e(a.token_code)}</span>
                  <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold ${a.status === 'Approved' ? 'bg-emerald-100 text-emerald-800' : a.status === 'Pending' ? 'bg-amber-100 text-amber-800' : a.status === 'Completed' ? 'bg-teal-100 text-teal-800' : 'bg-rose-100 text-rose-800'}">
                    ${e(statusLabel(req, a.status))}
                  </span>
                  <span class="text-xs font-bold text-slate-900" dir="ltr">${e(a.appointment_date)} @ ${e(a.appointment_time)}</span>
                  <span class="text-xs text-slate-500">• ${e(a.visit_type)}</span>
                </div>
                <h3 class="text-base font-bold text-slate-900">
                  ${e(a.patient_name)}
                  ${a.mr_number ? `<span class="text-xs font-mono text-slate-500 font-normal" dir="ltr">(${e(a.mr_number)})</span>` : ''}
                </h3>
                <p class="text-xs text-slate-600">
                  ${e(__(req, 'reg_phone'))}: <strong dir="ltr">${e(a.patient_phone)}</strong> • ${e(__(req, 'reg_email'))}: <span dir="ltr">${e(a.patient_email)}</span>
                  ${
                    a.blood_group || a.gender
                      ? `• ${e(__(req, 'reg_blood'))}: <span dir="ltr">${e(a.blood_group || '-')}</span>, ${e(__(req, 'allergies_lbl'))}: ${e(a.allergies || (ur ? 'کوئی نہیں' : 'None'))}`
                      : ''
                  }
                </p>
                ${
                  a.message
                    ? `<p class="text-xs text-slate-700 bg-slate-50 px-3 py-2 rounded-xl border border-slate-200">
                         <strong>${e(__(req, 'appt_msg'))}:</strong> ${e(a.message)}
                       </p>`
                    : ''
                }
              </div>

              <div class="flex flex-wrap items-center gap-2">
                ${
                  a.status === 'Pending'
                    ? `<form method="POST" action="/doctor/dashboard" class="inline">
                         ${csrfField(req)}
                         <input type="hidden" name="action" value="approve" />
                         <input type="hidden" name="appointment_id" value="${Number(a.id)}" />
                         <button type="submit" class="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl transition">${e(__(req, 'btn_approve'))}</button>
                       </form>
                       <form method="POST" action="/doctor/dashboard" class="inline" onsubmit="return confirm(${e(JSON.stringify(ur ? 'کیا آپ یہ اپائنٹمنٹ مسترد کرنا چاہتے ہیں؟' : 'Reject this appointment?'))});">
                         ${csrfField(req)}
                         <input type="hidden" name="action" value="reject" />
                         <input type="hidden" name="appointment_id" value="${Number(a.id)}" />
                         <button type="submit" class="px-4 py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-bold text-xs rounded-xl transition">${e(__(req, 'btn_reject'))}</button>
                       </form>`
                    : ''
                }
                ${
                  ['Pending', 'Approved'].includes(a.status)
                    ? `<button type="button" onclick="document.getElementById('rx-panel-${Number(a.id)}').classList.toggle('hidden')" class="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs rounded-xl transition">
                         ${e(__(req, 'complete_rx'))}
                       </button>`
                    : ''
                }
              </div>
            </div>

            ${
              ['Pending', 'Approved'].includes(a.status)
                ? `<div id="rx-panel-${Number(a.id)}" class="hidden mt-4 pt-4 border-t border-slate-100">
                     <form method="POST" action="/doctor/dashboard" class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                       ${csrfField(req)}
                       <input type="hidden" name="action" value="complete_with_record" />
                       <input type="hidden" name="appointment_id" value="${Number(a.id)}" />
                       <div class="sm:col-span-2">
                         <label class="block font-bold text-slate-700 mb-1">${e(__(req, 'diagnosis_lbl'))} *</label>
                         <input type="text" name="diagnosis" required placeholder="${e(ur ? 'مثلاً: موسمی بخار / ہائی بلڈ پریشر' : 'e.g. Acute Viral Fever / Hypertension')}" class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl" />
                       </div>
                       <div>
                         <label class="block font-bold text-slate-700 mb-1">${e(ur ? 'وائٹلز (بلڈ پریشر / بخار)' : 'Vitals (BP / Temp)')}</label>
                         <div class="flex gap-2">
                           <input type="text" name="vitals_bp" placeholder="120/80" class="w-1/2 px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl" dir="ltr" />
                           <input type="text" name="vitals_temp" placeholder="98.6 F" class="w-1/2 px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl" dir="ltr" />
                         </div>
                       </div>
                       <div class="sm:col-span-2">
                         <label class="block font-bold text-slate-700 mb-1">${e(__(req, 'prescription_lbl'))} *</label>
                         <textarea name="prescription" rows="2" required placeholder="${e(ur ? 'ادویات، خوراک اور ہدایات تحریر کریں...' : 'Medications, dosage, and instructions...')}" class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"></textarea>
                       </div>
                       <div>
                         <label class="block font-bold text-slate-700 mb-1">${e(__(req, 'lab_notes_lbl'))}</label>
                         <input type="text" name="lab_tests_recommended" placeholder="${e(ur ? 'مثلاً: CBC, ECG' : 'e.g. CBC, ECG')}" class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl mb-1.5" />
                         <input type="date" name="follow_up_date" min="${today}" class="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl" />
                       </div>
                       <div class="sm:col-span-3 flex justify-end">
                         <button type="submit" class="px-5 py-2.5 bg-teal-700 hover:bg-teal-800 text-white font-bold rounded-xl transition">${e(__(req, 'save_rx_btn'))}</button>
                       </div>
                     </form>
                   </div>`
                : ''
            }
          </div>`
            )
            .join('')
    }
  </div>

  <div id="availability" class="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
    <h2 class="text-lg font-bold text-slate-900 mb-4">${e(__(req, 'manage_avail'))}</h2>
    <form method="POST" action="/doctor/dashboard" class="grid grid-cols-1 sm:grid-cols-4 gap-4 items-end">
      ${csrfField(req)}
      <input type="hidden" name="action" value="update_availability" />
      <div>
        <label class="block text-xs font-bold text-slate-700 mb-1">${e(__(req, 'working_days_lbl'))}</label>
        <input type="text" name="working_days" required value="${e(doctor.working_days)}" class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs" />
      </div>
      <div>
        <label class="block text-xs font-bold text-slate-700 mb-1">${e(__(req, 'working_hours_lbl'))}</label>
        <input type="text" name="working_hours" required value="${e(doctor.working_hours)}" class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs" />
      </div>
      <div>
        <label class="block text-xs font-bold text-slate-700 mb-1">${e(__(req, 'next_avail_lbl'))}</label>
        <input type="text" name="next_available" required value="${e(doctor.next_available)}" class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs" />
      </div>
      <div class="flex items-center justify-between gap-3">
        <label class="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
          <input type="checkbox" name="is_available" value="1" ${Number(doctor.is_available) === 1 ? 'checked' : ''} class="rounded text-teal-600" />
          ${e(__(req, 'accept_patients_lbl'))}
        </label>
        <button type="submit" class="px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs rounded-xl transition">${e(__(req, 'btn_save'))}</button>
      </div>
    </form>
  </div>
</section>`;

  return renderPage(req, res, { pageTitle, siteSettings, bodyHtml });
});

router.post('/doctor/dashboard', requireRole(['doctor']), async (req, res) => {
  if (!verifyCsrfToken(req)) {
    return res.status(403).send(e(__(req, 'err_csrf')));
  }
  const user = currentUser(req);
  const doctor = await loadDoctorProfile(req, user);
  if (!doctor) return res.redirect('/');

  const doctorId = Number(doctor.id);
  const ur = isUrdu(req);
  const action = String(req.body?.action || '');

  if (action === 'approve' || action === 'reject') {
    const apptId = Number.parseInt(req.body?.appointment_id || '0', 10) || 0;
    const notes = String(req.body?.doctor_notes || '').trim();
    const newStatus = action === 'approve' ? 'Approved' : 'Rejected';
    const [upd] = await db.execute(
      'UPDATE appointments SET status = ?, doctor_notes = ? WHERE id = ? AND doctor_id = ?',
      [newStatus, notes || null, apptId, doctorId]
    );
    if (upd.affectedRows > 0) {
      setFlash(
        req,
        'success',
        ur ? `اپائنٹمنٹ کی صورتحال "${statusLabel(req, newStatus)}" کر دی گئی۔` : `Appointment marked as ${newStatus}.`
      );
    } else {
      setFlash(req, 'error', ur ? 'اپائنٹمنٹ نہیں ملی یا کوئی تبدیلی نہیں ہوئی۔' : 'Appointment not found or unchanged.');
    }
    return res.redirect('/doctor/dashboard');
  }

  if (action === 'complete_with_record') {
    const apptId = Number.parseInt(req.body?.appointment_id || '0', 10) || 0;
    const diagnosis = String(req.body?.diagnosis || '').trim();
    const rx = String(req.body?.prescription || '').trim();
    const labs = String(req.body?.lab_tests_recommended || '').trim();
    const bp = String(req.body?.vitals_bp || '').trim();
    const temp = String(req.body?.vitals_temp || '').trim();
    const followUp = String(req.body?.follow_up_date || '').trim();
    const notes = String(req.body?.notes || '').trim();

    const appt = await db.queryOne('SELECT * FROM appointments WHERE id = ? AND doctor_id = ? LIMIT 1', [
      apptId,
      doctorId,
    ]);
    if (appt) {
      await db.withTransaction(async (conn) => {
        await conn.execute("UPDATE appointments SET status = 'Completed', doctor_notes = ? WHERE id = ?", [
          diagnosis || 'Consultation completed',
          apptId,
        ]);
        if (appt.patient_id && diagnosis && rx) {
          await conn.execute(
            `INSERT INTO medical_records
             (appointment_id, patient_id, doctor_id, diagnosis, prescription, lab_tests_recommended, vitals_bp, vitals_temp, follow_up_date, notes)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
              apptId,
              appt.patient_id,
              doctorId,
              diagnosis,
              rx,
              labs || null,
              bp || null,
              temp || null,
              followUp || null,
              notes || null,
            ]
          );
        }
      });
      setFlash(
        req,
        'success',
        ur
          ? `معائنہ مکمل ہو گیا${appt.patient_id && diagnosis ? ' اور طبی ریکارڈ محفوظ کر لیا گیا۔' : '۔'}`
          : `Appointment completed${appt.patient_id && diagnosis ? ' and medical record saved.' : '.'}`
      );
    }
    return res.redirect('/doctor/dashboard');
  }

  if (action === 'update_availability') {
    const isAvail = req.body?.is_available ? 1 : 0;
    const days = String(req.body?.working_days || 'Mon - Sat').trim();
    const hours = String(req.body?.working_hours || '09:00 AM - 06:00 PM').trim();
    const nextAv = String(req.body?.next_available || 'Today, 3:00 PM').trim();

    await db.execute(
      'UPDATE doctors SET is_available = ?, working_days = ?, working_hours = ?, next_available = ? WHERE id = ?',
      [isAvail, days, hours, nextAv, doctorId]
    );
    setFlash(
      req,
      'success',
      ur ? 'دستیابی اور کلینک کے اوقات اپ ڈیٹ کر دیے گئے۔' : 'Availability and working hours updated.'
    );
    return res.redirect('/doctor/dashboard#availability');
  }

  return res.redirect('/doctor/dashboard');
});

module.exports = router;
