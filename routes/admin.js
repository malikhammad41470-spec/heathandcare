/**
 * Health and Care — Admin Control Center Routes
 * Replaces: admin/_nav.php, admin/dashboard.php, admin/appointments.php,
 *           admin/doctors.php, admin/patients.php, admin/messages.php, admin/content.php
 */

const fs = require('fs');
const express = require('express');
const db = require('../config/database');
const { __, isUrdu, statusLabel, deptLabel } = require('../includes/i18n');
const {
  e,
  csrfField,
  verifyCsrfToken,
  requireRole,
  setFlash,
  hashPassword,
  doctorUpload,
  validateUploadedImageSignature,
  getSiteSettings,
  slugify,
} = require('../includes/auth');
const { renderPage } = require('../includes/layout');

const router = express.Router();

const DEPT_MAP = {
  cardiology: 'Cardiology',
  neurology: 'Neurology',
  pediatrics: 'Pediatrics',
  orthopedics: 'Orthopedics',
  dermatology: 'Dermatology',
  general: 'General Medicine',
};

async function renderAdminNav(req, currentPage) {
  const unreadRow = await db.queryOne('SELECT COUNT(*) AS cnt FROM contact_messages WHERE is_read = 0');
  const pendingRow = await db.queryOne("SELECT COUNT(*) AS cnt FROM appointments WHERE status = 'Pending'");
  const unreadMsgCount = Number(unreadRow?.cnt || 0);
  const pendingApptCount = Number(pendingRow?.cnt || 0);

  const items = [
    ['dashboard', __(req, 'adm_nav_overview'), 'layout-dashboard', 0],
    ['appointments', __(req, 'adm_nav_appts'), 'calendar-check', pendingApptCount],
    ['doctors', __(req, 'adm_nav_docs'), 'stethoscope', 0],
    ['patients', __(req, 'adm_nav_pats'), 'users', 0],
    ['messages', __(req, 'adm_nav_msgs'), 'mail', unreadMsgCount],
    ['content', __(req, 'adm_nav_content'), 'sliders', 0],
  ];

  return `
<div class="bg-gradient-to-r from-slate-900 via-teal-950 to-slate-900 text-white rounded-3xl p-6 mb-8 shadow-xl">
  <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-white/10">
    <div>
      <span class="px-2.5 py-0.5 rounded-full bg-teal-500/20 border border-teal-400/30 text-teal-300 text-[10px] font-bold uppercase tracking-wider">
        ${e(__(req, 'adm_badge'))}
      </span>
      <h1 class="text-2xl font-extrabold mt-1">${e(__(req, 'adm_title'))}</h1>
    </div>
    <a href="/" target="_blank" class="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold transition inline-flex items-center gap-1.5 self-start">
      <i data-lucide="external-link" class="w-4 h-4"></i>
      <span>${e(__(req, 'adm_view_site'))}</span>
    </a>
  </div>
  <nav class="flex flex-wrap gap-2 pt-4">
    ${items
      .map(
        ([slug, label, icon, badge]) => `
      <a href="/admin/${slug}" class="px-4 py-2 rounded-xl text-xs font-bold transition inline-flex items-center gap-2 ${currentPage === slug ? 'bg-teal-600 text-white shadow' : 'bg-white/5 text-slate-300 hover:bg-white/15 hover:text-white'}">
        <i data-lucide="${e(icon)}" class="w-4 h-4"></i>
        <span>${e(label)}</span>
        ${badge > 0 ? `<span class="px-1.5 py-0.2 rounded-full text-[10px] bg-amber-400 text-slate-900 font-extrabold">${badge}</span>` : ''}
      </a>`
      )
      .join('')}
  </nav>
</div>`;
}

// ======================= ADMIN OVERVIEW & REPORTS =======================
router.get('/dashboard', requireRole(['admin']), async (req, res) => {
  const [
    patC,
    docC,
    apptC,
    pendC,
    appC,
    compC,
    unreadC,
    fbC,
    recentAppointments,
    deptReport,
    siteSettings,
    navHtml,
  ] = await Promise.all([
    db.queryOne('SELECT COUNT(*) AS c FROM patients'),
    db.queryOne('SELECT COUNT(*) AS c FROM doctors'),
    db.queryOne('SELECT COUNT(*) AS c FROM appointments'),
    db.queryOne("SELECT COUNT(*) AS c FROM appointments WHERE status = 'Pending'"),
    db.queryOne("SELECT COUNT(*) AS c FROM appointments WHERE status = 'Approved'"),
    db.queryOne("SELECT COUNT(*) AS c FROM appointments WHERE status = 'Completed'"),
    db.queryOne('SELECT COUNT(*) AS c FROM contact_messages WHERE is_read = 0'),
    db.queryOne('SELECT COUNT(*) AS c FROM feedback'),
    db.queryAll(
      `SELECT a.*, d.full_name AS doctor_name
       FROM appointments a
       INNER JOIN doctors d ON d.id = a.doctor_id
       ORDER BY a.created_at DESC, a.id DESC
       LIMIT 8`
    ),
    db.queryAll(
      `SELECT d.department,
              COUNT(a.id) AS total_bookings,
              SUM(CASE WHEN a.status = 'Completed' THEN 1 ELSE 0 END) AS completed_count,
              SUM(CASE WHEN a.status IN ('Approved','Completed') THEN d.consultation_fee ELSE 0 END) AS projected_revenue
       FROM doctors d
       LEFT JOIN appointments a ON a.doctor_id = d.id
       GROUP BY d.department
       ORDER BY total_bookings DESC`
    ),
    getSiteSettings(),
    renderAdminNav(req, 'dashboard'),
  ]);

  const stats = {
    total_patients: Number(patC?.c || 0),
    total_doctors: Number(docC?.c || 0),
    total_appointments: Number(apptC?.c || 0),
    pending_appts: Number(pendC?.c || 0),
    approved_appts: Number(appC?.c || 0),
    completed_appts: Number(compC?.c || 0),
    unread_messages: Number(unreadC?.c || 0),
    feedback_count: Number(fbC?.c || 0),
  };

  const ur = isUrdu(req);
  const alignTable = ur ? 'text-right' : 'text-left';
  const alignEnd = ur ? 'text-left' : 'text-right';
  const pageTitle = ur ? 'ایڈمن ڈیش بورڈ — ہیلتھ اینڈ کیئر' : 'Admin Dashboard — Health and Care';

  const bodyHtml = `
<section class="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
  ${navHtml}

  <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
    <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
      <p class="text-[11px] font-bold uppercase text-slate-500">${e(__(req, 'kpi_patients'))}</p>
      <p class="text-3xl font-extrabold text-slate-900 mt-1">${stats.total_patients}</p>
    </div>
    <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
      <p class="text-[11px] font-bold uppercase text-slate-500">${e(__(req, 'kpi_doctors'))}</p>
      <p class="text-3xl font-extrabold text-teal-700 mt-1">${stats.total_doctors}</p>
    </div>
    <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
      <p class="text-[11px] font-bold uppercase text-slate-500">${e(__(req, 'kpi_appts'))}</p>
      <p class="text-3xl font-extrabold text-slate-900 mt-1">${stats.total_appointments}</p>
    </div>
    <div class="bg-white rounded-2xl p-5 border border-amber-200 bg-amber-50/30 shadow-sm">
      <p class="text-[11px] font-bold uppercase text-amber-700">${e(__(req, 'kpi_pending'))}</p>
      <p class="text-3xl font-extrabold text-amber-600 mt-1">${stats.pending_appts}</p>
    </div>
    <div class="bg-white rounded-2xl p-5 border border-emerald-200 bg-emerald-50/30 shadow-sm">
      <p class="text-[11px] font-bold uppercase text-emerald-700">${e(__(req, 'kpi_approved'))}</p>
      <p class="text-3xl font-extrabold text-emerald-600 mt-1">${stats.approved_appts}</p>
    </div>
    <div class="bg-white rounded-2xl p-5 border border-teal-200 bg-teal-50/30 shadow-sm">
      <p class="text-[11px] font-bold uppercase text-teal-800">${e(__(req, 'kpi_completed'))}</p>
      <p class="text-3xl font-extrabold text-teal-700 mt-1">${stats.completed_appts}</p>
    </div>
  </div>

  <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
    <div class="lg:col-span-8 bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
      <div class="flex items-center justify-between mb-4">
        <h2 class="text-lg font-bold text-slate-900">${e(__(req, 'recent_appts'))}</h2>
        <a href="/admin/appointments" class="text-xs font-bold text-teal-700 hover:underline">${e(__(req, 'view_all'))}</a>
      </div>

      ${
        recentAppointments.length === 0
          ? `<p class="text-xs text-slate-500 py-4">${e(__(req, 'no_appts_yet'))}</p>`
          : `<div class="overflow-x-auto">
               <table class="w-full ${alignTable} text-xs">
                 <thead>
                   <tr class="border-b border-slate-200 text-slate-500 uppercase text-[10px]">
                     <th class="py-2.5 px-2">${e(__(req, 'token_col'))}</th>
                     <th class="py-2.5 px-2">${e(__(req, 'patient_col'))}</th>
                     <th class="py-2.5 px-2">${e(__(req, 'doctor_col'))}</th>
                     <th class="py-2.5 px-2">${e(__(req, 'schedule_col'))}</th>
                     <th class="py-2.5 px-2">${e(__(req, 'status_col'))}</th>
                     <th class="py-2.5 px-2 ${alignEnd}">${e(__(req, 'actions_col'))}</th>
                   </tr>
                 </thead>
                 <tbody class="divide-y divide-slate-100">
                   ${recentAppointments
                     .map(
                       (a) => `
                     <tr>
                       <td class="py-3 px-2 font-mono font-bold text-teal-700" dir="ltr">${e(a.token_code)}</td>
                       <td class="py-3 px-2">
                         <p class="font-bold text-slate-900">${e(a.patient_name)}</p>
                         <p class="text-[10px] text-slate-500" dir="ltr">${e(a.patient_phone)}</p>
                       </td>
                       <td class="py-3 px-2 text-slate-700">${e(a.doctor_name)}</td>
                       <td class="py-3 px-2 text-slate-600" dir="ltr">${e(a.appointment_date)}<br>${e(a.appointment_time)}</td>
                       <td class="py-3 px-2">
                         <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${a.status === 'Approved' ? 'bg-emerald-100 text-emerald-800' : a.status === 'Pending' ? 'bg-amber-100 text-amber-800' : a.status === 'Completed' ? 'bg-teal-100 text-teal-800' : 'bg-rose-100 text-rose-800'}">
                           ${e(statusLabel(req, a.status))}
                         </span>
                       </td>
                       <td class="py-3 px-2 ${alignEnd} whitespace-nowrap">
                         ${
                           a.status === 'Pending'
                             ? `<form method="POST" action="/admin/dashboard" class="inline">
                                  ${csrfField(req)}
                                  <input type="hidden" name="appointment_id" value="${Number(a.id)}" />
                                  <input type="hidden" name="status" value="Approved" />
                                  <button type="submit" class="px-2.5 py-1 bg-emerald-600 text-white rounded-lg text-[10px] font-bold">${e(__(req, 'btn_approve'))}</button>
                                </form>
                                <form method="POST" action="/admin/dashboard" class="inline">
                                  ${csrfField(req)}
                                  <input type="hidden" name="appointment_id" value="${Number(a.id)}" />
                                  <input type="hidden" name="status" value="Rejected" />
                                  <button type="submit" class="px-2.5 py-1 bg-rose-100 text-rose-700 rounded-lg text-[10px] font-bold">${e(__(req, 'btn_reject'))}</button>
                                </form>`
                             : `<span class="text-[10px] text-slate-400">${e(ur ? 'مکمل' : 'Updated')}</span>`
                         }
                       </td>
                     </tr>`
                     )
                     .join('')}
                 </tbody>
               </table>
             </div>`
      }
    </div>

    <div class="lg:col-span-4 space-y-6">
      <div class="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
        <h2 class="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
          <i data-lucide="bar-chart-3" class="w-5 h-5 text-teal-600"></i>
          ${e(__(req, 'dept_reports'))}
        </h2>
        <div class="space-y-3">
          ${deptReport
            .map(
              (dr) => `
            <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 text-xs">
              <div class="flex items-center justify-between font-bold text-slate-900">
                <span>${e(deptLabel(req, dr.department))}</span>
                <span class="text-teal-700">${Number(dr.total_bookings)} ${e(ur ? 'بکنگز' : 'Bookings')}</span>
              </div>
              <div class="flex items-center justify-between text-[11px] text-slate-500 mt-1">
                <span>${e(__(req, 'kpi_completed'))}: ${Number(dr.completed_count || 0)}</span>
                <span dir="ltr">Rs. ${Number(dr.projected_revenue || 0).toLocaleString('en-US')}</span>
              </div>
            </div>`
            )
            .join('')}
        </div>
      </div>

      <div class="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 text-xs space-y-2">
        <h3 class="text-sm font-bold text-slate-900">${e(ur ? 'پیغامات و آراء کا خلاصہ' : 'Inbox & Feedback Summary')}</h3>
        <p class="text-slate-600">${e(__(req, 'unread_msgs'))}: <strong class="text-rose-600">${stats.unread_messages}</strong></p>
        <p class="text-slate-600">${e(__(req, 'adm_nav_msgs'))}: <strong class="text-teal-700">${stats.feedback_count}</strong></p>
        <a href="/admin/messages" class="inline-block mt-2 px-4 py-2 bg-slate-900 text-white font-bold rounded-xl">${e(ur ? 'ان باکس کھولیں ←' : 'Open Inbox →')}</a>
      </div>
    </div>
  </div>
</section>`;

  return renderPage(req, res, { pageTitle, siteSettings, bodyHtml });
});

router.post('/dashboard', requireRole(['admin']), async (req, res) => {
  if (!verifyCsrfToken(req)) return res.status(403).send(e(__(req, 'err_csrf')));
  const apptId = Number.parseInt(req.body?.appointment_id || '0', 10) || 0;
  const status = String(req.body?.status || '');
  const ur = isUrdu(req);
  if (apptId > 0 && ['Pending', 'Approved', 'Rejected', 'Completed', 'Cancelled'].includes(status)) {
    await db.execute('UPDATE appointments SET status = ? WHERE id = ?', [status, apptId]);
    setFlash(
      req,
      'success',
      ur ? `اپائنٹمنٹ کی صورتحال "${statusLabel(req, status)}" کر دی گئی۔` : `Appointment status updated to ${status}.`
    );
  }
  return res.redirect('/admin/dashboard');
});

// ======================= ADMIN APPOINTMENTS =======================
router.get('/appointments', requireRole(['admin']), async (req, res) => {
  const statusFilter = String(req.query?.status || 'all');
  const search = String(req.query?.q || '').trim();

  let sql = `SELECT a.*, d.full_name AS doctor_name, d.fee_display
             FROM appointments a
             INNER JOIN doctors d ON d.id = a.doctor_id
             WHERE 1=1`;
  const params = [];
  if (['Pending', 'Approved', 'Rejected', 'Completed', 'Cancelled'].includes(statusFilter)) {
    sql += ' AND a.status = ?';
    params.push(statusFilter);
  }
  if (search) {
    sql += ' AND (a.token_code LIKE ? OR a.patient_name LIKE ? OR a.patient_email LIKE ? OR a.patient_phone LIKE ? OR d.full_name LIKE ?)';
    const like = `%${search}%`;
    params.push(like, like, like, like, like);
  }
  sql += ' ORDER BY a.appointment_date DESC, a.id DESC';

  const [appointments, siteSettings, navHtml] = await Promise.all([
    db.queryAll(sql, params),
    getSiteSettings(),
    renderAdminNav(req, 'appointments'),
  ]);

  const ur = isUrdu(req);
  const alignTable = ur ? 'text-right' : 'text-left';
  const alignEnd = ur ? 'text-left' : 'text-right';
  const pageTitle = ur ? 'اپائنٹمنٹس کا انتظام — ایڈمن پورٹل' : 'Manage Appointments — Admin Portal';

  const filters = {
    all: __(req, 'all_option'),
    Pending: __(req, 'status_Pending'),
    Approved: __(req, 'status_Approved'),
    Completed: __(req, 'status_Completed'),
    Rejected: __(req, 'status_Rejected'),
    Cancelled: __(req, 'status_Cancelled'),
  };

  const bodyHtml = `
<section class="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
  ${navHtml}

  <div class="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 mb-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
    <div class="flex flex-wrap gap-2">
      ${Object.entries(filters)
        .map(
          ([k, lbl]) => `
        <a href="?status=${encodeURIComponent(k)}&q=${encodeURIComponent(search)}" class="px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${statusFilter === k ? 'bg-teal-700 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}">
          ${e(lbl)}
        </a>`
        )
        .join('')}
    </div>
    <form method="GET" action="/admin/appointments" class="flex gap-2">
      <input type="hidden" name="status" value="${e(statusFilter)}" />
      <input type="text" name="q" value="${e(search)}" placeholder="${e(__(req, 'search_appts_ph'))}" class="px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs w-56" />
      <button type="submit" class="px-4 py-2 bg-teal-600 text-white font-bold text-xs rounded-xl">${e(__(req, 'btn_filter'))}</button>
    </form>
  </div>

  <div class="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 overflow-x-auto">
    <h2 class="text-lg font-bold text-slate-900 mb-4">${e(__(req, 'all_appts_title'))} (${appointments.length})</h2>
    <table class="w-full ${alignTable} text-xs">
      <thead>
        <tr class="border-b border-slate-200 text-slate-500 uppercase text-[11px]">
          <th class="py-3 px-2">${e(__(req, 'token_col'))}</th>
          <th class="py-3 px-2">${e(__(req, 'patient_col'))}</th>
          <th class="py-3 px-2">${e(__(req, 'doctor_col'))} &amp; ${e(__(req, 'dept_lbl'))}</th>
          <th class="py-3 px-2">${e(__(req, 'schedule_col'))}</th>
          <th class="py-3 px-2">${e(__(req, 'contact_message'))}</th>
          <th class="py-3 px-2">${e(__(req, 'status_col'))}</th>
          <th class="py-3 px-2 ${alignEnd}">${e(__(req, 'actions_col'))}</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-slate-100">
        ${
          appointments.length === 0
            ? `<tr><td colspan="7" class="py-6 text-center text-slate-500">${e(__(req, 'no_assigned_appts'))}</td></tr>`
            : appointments
                .map(
                  (a) => `
              <tr class="hover:bg-slate-50/70">
                <td class="py-3 px-2 font-mono font-bold text-teal-700" dir="ltr">${e(a.token_code)}</td>
                <td class="py-3 px-2">
                  <p class="font-bold text-slate-900">${e(a.patient_name)}</p>
                  <p class="text-[11px] text-slate-500" dir="ltr">${e(a.patient_phone)} • ${e(a.patient_email)}</p>
                </td>
                <td class="py-3 px-2">
                  <p class="font-semibold text-slate-800">${e(a.doctor_name)}</p>
                  <p class="text-[11px] text-slate-500">${e(deptLabel(req, a.department))} • ${e(a.visit_type)}</p>
                </td>
                <td class="py-3 px-2 font-semibold text-slate-800" dir="ltr">${e(a.appointment_date)}<br><span class="text-teal-700">${e(a.appointment_time)}</span></td>
                <td class="py-3 px-2 text-slate-600 max-w-xs">${e(a.message || '-')}</td>
                <td class="py-3 px-2">
                  <span class="px-2.5 py-1 rounded-full text-[10px] font-bold ${a.status === 'Approved' ? 'bg-emerald-100 text-emerald-800' : a.status === 'Pending' ? 'bg-amber-100 text-amber-800' : a.status === 'Completed' ? 'bg-teal-100 text-teal-800' : 'bg-rose-100 text-rose-800'}">
                    ${e(statusLabel(req, a.status))}
                  </span>
                </td>
                <td class="py-3 px-2 ${alignEnd} whitespace-nowrap">
                  <form method="POST" action="/admin/appointments" class="inline-flex items-center gap-1">
                    ${csrfField(req)}
                    <input type="hidden" name="action" value="update_status" />
                    <input type="hidden" name="appointment_id" value="${Number(a.id)}" />
                    <select name="status" class="px-2 py-1 bg-slate-50 border border-slate-200 rounded-lg text-[11px] font-semibold">
                      ${['Pending', 'Approved', 'Rejected', 'Completed', 'Cancelled']
                        .map((st) => `<option value="${st}" ${a.status === st ? 'selected' : ''}>${e(statusLabel(req, st))}</option>`)
                        .join('')}
                    </select>
                    <button type="submit" class="px-2.5 py-1 bg-teal-600 text-white font-bold rounded-lg text-[11px]">${e(__(req, 'btn_save'))}</button>
                  </form>
                  <form method="POST" action="/admin/appointments" class="inline ms-1" onsubmit="return confirm(${e(JSON.stringify(ur ? 'کیا آپ واقعی یہ اپائنٹمنٹ ہمیشہ کے لیے حذف کرنا چاہتے ہیں؟' : 'Delete this appointment permanently?'))});">
                    ${csrfField(req)}
                    <input type="hidden" name="action" value="delete" />
                    <input type="hidden" name="appointment_id" value="${Number(a.id)}" />
                    <button type="submit" class="px-2.5 py-1 bg-rose-50 text-rose-700 border border-rose-200 font-bold rounded-lg text-[11px]">${e(__(req, 'btn_delete'))}</button>
                  </form>
                </td>
              </tr>`
                )
                .join('')
        }
      </tbody>
    </table>
  </div>
</section>`;

  return renderPage(req, res, { pageTitle, siteSettings, bodyHtml });
});

router.post('/appointments', requireRole(['admin']), async (req, res) => {
  if (!verifyCsrfToken(req)) return res.status(403).send(e(__(req, 'err_csrf')));
  const action = String(req.body?.action || '');
  const apptId = Number.parseInt(req.body?.appointment_id || '0', 10) || 0;
  const ur = isUrdu(req);

  if (action === 'update_status' && apptId > 0) {
    const status = String(req.body?.status || '');
    const notes = String(req.body?.doctor_notes || '').trim();
    if (['Pending', 'Approved', 'Rejected', 'Completed', 'Cancelled'].includes(status)) {
      await db.execute(
        "UPDATE appointments SET status = ?, doctor_notes = COALESCE(NULLIF(?, ''), doctor_notes) WHERE id = ?",
        [status, notes, apptId]
      );
      setFlash(
        req,
        'success',
        ur ? `اپائنٹمنٹ کی صورتحال "${statusLabel(req, status)}" کر دی گئی۔` : `Appointment updated to ${status}.`
      );
    }
  } else if (action === 'delete' && apptId > 0) {
    await db.execute('DELETE FROM appointments WHERE id = ?', [apptId]);
    setFlash(req, 'success', ur ? 'اپائنٹمنٹ ریکارڈ حذف کر دیا گیا۔' : 'Appointment deleted.');
  }
  return res.redirect('/admin/appointments');
});

// ======================= ADMIN DOCTORS =======================
router.get('/doctors', requireRole(['admin']), async (req, res) => {
  const editId = req.query?.edit ? Number.parseInt(req.query.edit, 10) : 0;
  const [editDoctor, doctors, siteSettings, navHtml] = await Promise.all([
    editId
      ? db.queryOne(
          'SELECT d.*, u.email AS login_email FROM doctors d LEFT JOIN users u ON u.id = d.user_id WHERE d.id = ? LIMIT 1',
          [editId]
        )
      : Promise.resolve(null),
    db.queryAll('SELECT d.*, u.email AS login_email FROM doctors d LEFT JOIN users u ON u.id = d.user_id ORDER BY d.id ASC'),
    getSiteSettings(),
    renderAdminNav(req, 'doctors'),
  ]);

  const ur = isUrdu(req);
  const pageTitle = ur ? 'ڈاکٹرز کا انتظام — ایڈمن پورٹل' : 'Manage Doctors — Admin Portal';

  const bodyHtml = `
<section class="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
  ${navHtml}

  <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
    <div class="lg:col-span-5 bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
      <div class="flex items-center justify-between mb-4">
        <h2 class="text-lg font-bold text-slate-900">${editDoctor ? e(__(req, 'edit_doctor_title')) : e(__(req, 'add_doctor_title'))}</h2>
        ${editDoctor ? `<a href="/admin/doctors" class="text-xs font-bold text-slate-500 hover:text-slate-800">${e(__(req, 'btn_cancel'))}</a>` : ''}
      </div>

      <form method="POST" action="/admin/doctors" enctype="multipart/form-data" class="space-y-3 text-xs">
        ${csrfField(req)}
        <input type="hidden" name="action" value="save_doctor" />
        <input type="hidden" name="doctor_id" value="${Number(editDoctor?.id || 0)}" />

        <div>
          <label class="block font-bold text-slate-700 mb-1">${e(ur ? 'مکمل نام و ڈگریاں *' : 'Full Name & Degrees *')}</label>
          <input type="text" name="full_name" required value="${e(editDoctor?.full_name || '')}" placeholder="${e(ur ? 'ڈاکٹر عثمان غنی، MBBS, FCPS' : 'Dr. Usman Ghani, MBBS, FCPS')}" class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl" />
        </div>
        <div>
          <label class="block font-bold text-slate-700 mb-1">${e(ur ? 'کلینکل عہدہ *' : 'Clinical Title *')}</label>
          <input type="text" name="title" required value="${e(editDoctor?.title || '')}" placeholder="${e(ur ? 'کنسلٹنٹ ماہرِ امراضِ قلب' : 'Consultant Cardiologist')}" class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl" />
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block font-bold text-slate-700 mb-1">${e(__(req, 'dept_lbl'))} *</label>
            <select name="dept_id" class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl">
              ${Object.entries(DEPT_MAP)
                .map(([k, v]) => `<option value="${e(k)}" ${(editDoctor?.dept_id || '') === k ? 'selected' : ''}>${e(deptLabel(req, v))}</option>`)
                .join('')}
            </select>
          </div>
          <div>
            <label class="block font-bold text-slate-700 mb-1">${e(ur ? 'او پی ڈی فیس (روپے) *' : 'OPD Fee (PKR) *')}</label>
            <input type="number" name="consultation_fee" required value="${e(String(editDoctor?.consultation_fee ?? '1500'))}" class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl" dir="ltr" />
          </div>
        </div>
        <div>
          <label class="block font-bold text-slate-700 mb-1">${e(ur ? 'مہارت (Specialization) *' : 'Specialization *')}</label>
          <input type="text" name="specialization" required value="${e(editDoctor?.specialization || '')}" placeholder="${e(ur ? 'امراضِ قلب و ای سی جی' : 'Interventional Cardiology & ECG')}" class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl" />
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block font-bold text-slate-700 mb-1">${e(ur ? 'تجربہ' : 'Experience')}</label>
            <input type="text" name="experience" value="${e(editDoctor?.experience || (ur ? '10+ سال تجربہ' : '10+ Years Experience'))}" class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl" />
          </div>
          <div>
            <label class="block font-bold text-slate-700 mb-1">${e(ur ? 'بیج / اعزاز' : 'Badge')}</label>
            <input type="text" name="badge" value="${e(editDoctor?.badge || (ur ? 'سینئر کنسلٹنٹ' : 'Senior Consultant'))}" class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl" />
          </div>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block font-bold text-slate-700 mb-1">${e(__(req, 'working_days_lbl'))}</label>
            <input type="text" name="working_days" value="${e(editDoctor?.working_days || 'Mon - Sat')}" class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl" />
          </div>
          <div>
            <label class="block font-bold text-slate-700 mb-1">${e(__(req, 'working_hours_lbl'))}</label>
            <input type="text" name="working_hours" value="${e(editDoctor?.working_hours || '09:00 AM - 06:00 PM')}" class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl" />
          </div>
        </div>
        <div>
          <label class="block font-bold text-slate-700 mb-1">${e(__(req, 'next_avail_lbl'))}</label>
          <input type="text" name="next_available" value="${e(editDoctor?.next_available || (ur ? 'آج شام 4:00 بجے' : 'Today, 4:00 PM'))}" class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl" />
        </div>
        <div>
          <label class="block font-bold text-slate-700 mb-1">${e(ur ? 'تعلیم / ادارہ' : 'Education / Institution')}</label>
          <input type="text" name="education" value="${e(editDoctor?.education || '')}" placeholder="${e(ur ? 'کنگ ایڈورڈ میڈیکل یونیورسٹی' : 'King Edward Medical University')}" class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl" />
        </div>
        <div>
          <label class="block font-bold text-slate-700 mb-1">${e(ur ? 'ٹیگز (کوما کے ساتھ)' : 'Tags (comma separated)')}</label>
          <input type="text" name="tags" value="${e(editDoctor?.tags || '')}" placeholder="ECG,Angioplasty,Heart Care" class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl" />
        </div>
        <div>
          <label class="block font-bold text-slate-700 mb-1">${e(__(req, 'bio_lbl'))}</label>
          <textarea name="bio" rows="2" class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl">${e(editDoctor?.bio || '')}</textarea>
        </div>
        <div>
          <label class="block font-bold text-slate-700 mb-1">${e(ur ? 'تصویر اپ لوڈ کریں (JPG/PNG/WEBP، زیادہ سے زیادہ 3MB)' : 'Upload Profile Picture (JPG/PNG/WEBP, max 3MB)')}</label>
          <input type="file" name="avatar" accept="image/jpeg,image/png,image/webp" class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl" />
        </div>

        <div class="pt-2 border-t border-slate-100 grid grid-cols-2 gap-3">
          <div>
            <label class="block font-bold text-slate-700 mb-1">${e(ur ? 'پورٹل لاگ ان ای میل' : 'Portal Login Email')}</label>
            <input type="email" name="login_email" ${editDoctor ? 'readonly' : ''} value="${e(editDoctor?.login_email || '')}" placeholder="doctor@healthandcare.pk" class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl" dir="ltr" />
          </div>
          <div>
            <label class="block font-bold text-slate-700 mb-1">${e(editDoctor ? (ur ? 'نیا پاس ورڈ (اختیاری)' : 'New Password (optional)') : (ur ? 'پورٹل پاس ورڈ' : 'Portal Password'))}</label>
            <input type="password" name="login_password" placeholder="${e(editDoctor ? (ur ? 'خالی چھوڑیں اگر تبدیل نہ کرنا ہو' : 'Leave blank to keep') : 'Default: Doctor@123')}" class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl" />
          </div>
        </div>

        <label class="flex items-center gap-2 font-bold text-slate-700 pt-1 cursor-pointer">
          <input type="checkbox" name="is_available" value="1" ${!editDoctor || Number(editDoctor.is_available) === 1 ? 'checked' : ''} />
          ${e(ur ? 'فعال اور ویب سائٹ پر دستیاب' : 'Active & Available on Public Website')}
        </label>

        <button type="submit" class="w-full py-3 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-xl shadow transition">
          ${e(editDoctor ? (ur ? 'ڈاکٹر پروفائل اپ ڈیٹ کریں' : 'Update Doctor Profile') : (ur ? 'سسٹم میں ڈاکٹر شامل کریں' : 'Add Doctor to System'))}
        </button>
      </form>
    </div>

    <div class="lg:col-span-7 bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
      <h2 class="text-lg font-bold text-slate-900 mb-4">${e(__(req, 'docs_directory_title'))} (${doctors.length})</h2>
      <div class="space-y-4">
        ${doctors
          .map(
            (d) => `
          <div class="p-4 rounded-2xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-teal-300 transition">
            <div class="flex items-center gap-3.5">
              <img src="/${e(String(d.avatar).replace(/^\/+/, ''))}" alt="${e(d.full_name)}" class="w-14 h-14 rounded-2xl object-cover border border-slate-200" onerror="this.src='/images/dr-tariq.jpg'" />
              <div>
                <div class="flex items-center gap-2">
                  <h3 class="text-sm font-bold text-slate-900">${e(d.full_name)}</h3>
                  <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${Number(d.is_available) === 1 ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'}">
                    ${Number(d.is_available) === 1 ? e(ur ? 'دستیاب' : 'Available') : e(ur ? 'مخفی' : 'Hidden')}
                  </span>
                </div>
                <p class="text-xs text-teal-700 font-semibold">${e(deptLabel(req, d.department))} • <span dir="ltr">${e(d.fee_display)}</span></p>
                <p class="text-[11px] text-slate-500"><span dir="ltr">${e(d.working_days)} (${e(d.working_hours)})</span> • ${e(ur ? 'لاگ ان:' : 'Login:')} <span dir="ltr">${e(d.login_email || '-')}</span></p>
              </div>
            </div>
            <div class="flex items-center gap-2">
              <a href="?edit=${Number(d.id)}" class="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-lg">${e(__(req, 'btn_edit'))}</a>
              <form method="POST" action="/admin/doctors" onsubmit="return confirm(${e(JSON.stringify(ur ? 'کیا آپ واقعی یہ ڈاکٹر اور ان کی اپائنٹمنٹس حذف کرنا چاہتے ہیں؟' : 'Delete this doctor and all their scheduled appointments?'))});">
                ${csrfField(req)}
                <input type="hidden" name="action" value="delete_doctor" />
                <input type="hidden" name="doctor_id" value="${Number(d.id)}" />
                <button type="submit" class="px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs rounded-lg border border-rose-200">${e(__(req, 'btn_delete'))}</button>
              </form>
            </div>
          </div>`
          )
          .join('')}
      </div>
    </div>
  </div>
</section>`;

  return renderPage(req, res, { pageTitle, siteSettings, bodyHtml });
});

router.post(
  '/doctors',
  requireRole(['admin']),
  (req, res, next) => {
    doctorUpload.single('avatar')(req, res, (err) => {
      if (err) {
        setFlash(req, 'error', err.message || 'Invalid image upload.');
        return res.redirect('/admin/doctors');
      }
      return next();
    });
  },
  async (req, res) => {
    const cleanUploadedFile = () => {
      if (req.file?.path && fs.existsSync(req.file.path)) {
        try {
          fs.unlinkSync(req.file.path);
        } catch (_) {
          // ignore
        }
      }
    };

    if (!verifyCsrfToken(req)) {
      cleanUploadedFile();
      return res.status(403).send(e(__(req, 'err_csrf')));
    }

    const ur = isUrdu(req);
    const action = String(req.body?.action || '');

    if (action === 'save_doctor') {
      const docId = Number.parseInt(req.body?.doctor_id || '0', 10) || 0;
      const fullName = String(req.body?.full_name || '').trim();
      const title = String(req.body?.title || '').trim();
      const deptId = String(req.body?.dept_id || 'general').trim();
      const department = DEPT_MAP[deptId] || 'General Medicine';
      const spec = String(req.body?.specialization || '').trim();
      const education = String(req.body?.education || '').trim();
      const experience = String(req.body?.experience || '10+ Years Experience').trim();
      const fee = Math.max(0, Number.parseFloat(req.body?.consultation_fee || '1500') || 1500);
      const feeDisplay = `Rs. ${Math.round(fee).toLocaleString('en-US')}`;
      const workDays = String(req.body?.working_days || 'Mon - Sat').trim();
      const workHours = String(req.body?.working_hours || '09:00 AM - 06:00 PM').trim();
      const nextAvail = String(req.body?.next_available || 'Today, 3:00 PM').trim();
      const badge = String(req.body?.badge || 'Specialist Consultant').trim();
      const tags = String(req.body?.tags || '').trim();
      const bio = String(req.body?.bio || '').trim();
      const isAvail = req.body?.is_available ? 1 : 0;
      const loginEmail = String(req.body?.login_email || '').trim();
      const loginPass = String(req.body?.login_password || '');

      if (!fullName || !title || !spec) {
        cleanUploadedFile();
        setFlash(
          req,
          'error',
          ur ? 'ڈاکٹر کا نام، عہدہ اور مہارت درج کرنا ضروری ہے۔' : 'Doctor Name, Title, and Specialization are required.'
        );
        return res.redirect('/admin/doctors');
      }

      let uploadedAvatar = null;
      if (req.file) {
        if (!validateUploadedImageSignature(req.file.path)) {
          cleanUploadedFile();
          setFlash(req, 'error', 'Invalid image file content. Only real JPG, PNG, and WEBP images are allowed.');
          return res.redirect(`/admin/doctors${docId ? `?edit=${docId}` : ''}`);
        }
        uploadedAvatar = `uploads/doctors/${req.file.filename}`;
      }

      try {
        await db.withTransaction(async (conn) => {
          if (docId > 0) {
            const [oldRows] = await conn.execute('SELECT * FROM doctors WHERE id = ? LIMIT 1', [docId]);
            const old = oldRows[0];
            if (!old) throw new Error('Doctor record not found.');
            const avatarPath = uploadedAvatar || old.avatar;

            await conn.execute(
              `UPDATE doctors SET full_name = ?, title = ?, department = ?, dept_id = ?, specialization = ?,
               education = ?, experience = ?, consultation_fee = ?, fee_display = ?, avatar = ?, badge = ?,
               tags = ?, bio = ?, working_days = ?, working_hours = ?, next_available = ?, is_available = ?
               WHERE id = ?`,
              [
                fullName,
                title,
                department,
                deptId,
                spec,
                education,
                experience,
                fee,
                feeDisplay,
                avatarPath,
                badge,
                tags,
                bio,
                workDays,
                workHours,
                nextAvail,
                isAvail,
                docId,
              ]
            );

            if (old.user_id) {
              await conn.execute('UPDATE users SET full_name = ? WHERE id = ?', [fullName, old.user_id]);
              if (loginPass.length >= 6) {
                const hash = await hashPassword(loginPass);
                await conn.execute('UPDATE users SET password_hash = ? WHERE id = ?', [hash, old.user_id]);
              }
            }
            setFlash(
              req,
              'success',
              ur ? 'ڈاکٹر کی پروفائل کامیابی سے اپ ڈیٹ کر دی گئی۔' : 'Doctor profile updated successfully.'
            );
          } else {
            let userId = null;
            if (loginEmail && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(loginEmail)) {
              const [chk] = await conn.execute('SELECT id FROM users WHERE email = ? LIMIT 1', [loginEmail]);
              if (chk.length > 0) {
                throw new Error(ur ? 'یہ لاگ ان ای میل پہلے سے موجود ہے۔' : 'Login email already exists in users table.');
              }
              const pwToHash = loginPass.length >= 6 ? loginPass : 'Doctor@123';
              const hash = await hashPassword(pwToHash);
              const [insU] = await conn.execute(
                "INSERT INTO users (full_name, email, password_hash, role, status) VALUES (?, ?, ?, 'doctor', 'active')",
                [fullName, loginEmail, hash]
              );
              userId = Number(insU.insertId);
            }

            const slug = slugify(fullName);
            const avatarPath = uploadedAvatar || 'images/dr-tariq.jpg';
            await conn.execute(
              `INSERT INTO doctors
               (user_id, slug, full_name, title, department, dept_id, specialization, education, experience,
                consultation_fee, fee_display, avatar, badge, tags, bio, working_days, working_hours, next_available, is_available)
               VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
              [
                userId,
                slug,
                fullName,
                title,
                department,
                deptId,
                spec,
                education,
                experience,
                fee,
                feeDisplay,
                avatarPath,
                badge,
                tags,
                bio,
                workDays,
                workHours,
                nextAvail,
                isAvail,
              ]
            );
            setFlash(
              req,
              'success',
              ur ? 'نیا ڈاکٹر ہیلتھ اینڈ کیئر ڈائریکٹری میں شامل کر دیا گیا۔' : 'New doctor added to Health and Care directory.'
            );
          }
        });
      } catch (ex) {
        cleanUploadedFile();
        setFlash(req, 'error', `${ur ? 'ڈاکٹر محفوظ کرنے میں خرابی: ' : 'Failed to save doctor: '}${ex.message}`);
      }
      return res.redirect('/admin/doctors');
    }

    if (action === 'delete_doctor') {
      cleanUploadedFile();
      const docId = Number.parseInt(req.body?.doctor_id || '0', 10) || 0;
      const dRow = await db.queryOne('SELECT user_id FROM doctors WHERE id = ?', [docId]);
      await db.withTransaction(async (conn) => {
        await conn.execute('DELETE FROM doctors WHERE id = ?', [docId]);
        if (dRow?.user_id) {
          await conn.execute("DELETE FROM users WHERE id = ? AND role = 'doctor'", [dRow.user_id]);
        }
      });
      setFlash(req, 'success', ur ? 'ڈاکٹر کا ریکارڈ حذف کر دیا گیا۔' : 'Doctor removed successfully.');
      return res.redirect('/admin/doctors');
    }

    cleanUploadedFile();
    return res.redirect('/admin/doctors');
  }
);

// ======================= ADMIN PATIENTS =======================
router.get('/patients', requireRole(['admin']), async (req, res) => {
  const q = String(req.query?.q || '').trim();
  let sql = `SELECT p.*, u.id AS uid, u.full_name, u.email, u.phone, u.status, u.created_at AS joined_at,
             (SELECT COUNT(*) FROM appointments a WHERE a.patient_id = p.id) AS appt_count
             FROM patients p
             INNER JOIN users u ON u.id = p.user_id`;
  const params = [];
  if (q) {
    sql += ' WHERE u.full_name LIKE ? OR u.email LIKE ? OR u.phone LIKE ? OR p.mr_number LIKE ?';
    const like = `%${q}%`;
    params.push(like, like, like, like);
  }
  sql += ' ORDER BY p.id DESC';

  const [patients, siteSettings, navHtml] = await Promise.all([
    db.queryAll(sql, params),
    getSiteSettings(),
    renderAdminNav(req, 'patients'),
  ]);

  const viewId = req.query?.view ? Number.parseInt(req.query.view, 10) : 0;
  const viewPatient = viewId ? patients.find((pt) => Number(pt.id) === viewId) || null : null;

  const ur = isUrdu(req);
  const alignTable = ur ? 'text-right' : 'text-left';
  const alignEnd = ur ? 'text-left' : 'text-right';
  const pageTitle = ur ? 'مریضوں کا انتظام — ایڈمن پورٹل' : 'Manage Patients — Admin Portal';

  const bodyHtml = `
<section class="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
  ${navHtml}

  <div class="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
    <div>
      <h2 class="text-lg font-bold text-slate-900">${e(__(req, 'pats_title'))} (${patients.length})</h2>
      <p class="text-xs text-slate-500">${e(ur ? 'نام، ایم آر نمبر، ای میل یا فون نمبر سے تلاش کریں (اردو و انگریزی دونوں کی سہولت)۔' : 'Search by name, MR number, email, or mobile phone.')}</p>
    </div>
    <form method="GET" action="/admin/patients" class="flex gap-2">
      <input type="text" name="q" value="${e(q)}" placeholder="${e(__(req, 'pat_search_ph'))}" class="px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs w-56 focus:outline-none focus:ring-2 focus:ring-teal-500" />
      <button type="submit" class="px-4 py-2 bg-teal-600 text-white font-bold text-xs rounded-xl">${e(__(req, 'btn_search'))}</button>
      ${q ? `<a href="/admin/patients" class="px-3 py-2 bg-slate-100 text-slate-700 font-bold text-xs rounded-xl">${e(__(req, 'btn_reset'))}</a>` : ''}
    </form>
  </div>

  ${
    viewPatient
      ? `<div class="bg-white rounded-3xl border-2 border-teal-500/40 shadow-md p-6 mb-8">
           <div class="flex items-center justify-between mb-4">
             <h3 class="text-base font-extrabold text-slate-900">${e(__(req, 'edit_pat_title'))}: ${e(viewPatient.full_name)} (<span dir="ltr">${e(viewPatient.mr_number)}</span>)</h3>
             <a href="/admin/patients" class="text-xs font-bold text-slate-500 hover:text-slate-800">${e(__(req, 'btn_cancel'))}</a>
           </div>
           <form method="POST" action="/admin/patients" class="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
             ${csrfField(req)}
             <input type="hidden" name="action" value="edit_patient" />
             <input type="hidden" name="patient_id" value="${Number(viewPatient.id)}" />
             <input type="hidden" name="user_id" value="${Number(viewPatient.uid)}" />

             <div>
               <label class="block font-bold text-slate-700 mb-1">${e(__(req, 'reg_name'))}</label>
               <input type="text" name="full_name" required value="${e(viewPatient.full_name)}" class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl" />
             </div>
             <div>
               <label class="block font-bold text-slate-700 mb-1">${e(__(req, 'reg_phone'))}</label>
               <input type="text" name="phone" value="${e(viewPatient.phone)}" class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl" />
             </div>
             <div>
               <label class="block font-bold text-slate-700 mb-1">${e(__(req, 'reg_gender'))}</label>
               <select name="gender" class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl">
                 ${[
                   ['Male', __(req, 'gender_male')],
                   ['Female', __(req, 'gender_female')],
                   ['Other', __(req, 'gender_other')],
                 ]
                   .map(([gv, gl]) => `<option value="${gv}" ${viewPatient.gender === gv ? 'selected' : ''}>${e(gl)}</option>`)
                   .join('')}
               </select>
             </div>
             <div>
               <label class="block font-bold text-slate-700 mb-1">${e(__(req, 'reg_blood'))}</label>
               <input type="text" name="blood_group" value="${e(viewPatient.blood_group)}" class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl" dir="ltr" />
             </div>
             <div>
               <label class="block font-bold text-slate-700 mb-1">${e(__(req, 'reg_address'))}</label>
               <input type="text" name="address" value="${e(viewPatient.address)}" class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl" />
             </div>
             <div>
               <label class="block font-bold text-slate-700 mb-1">${e(__(req, 'allergies_lbl'))}</label>
               <input type="text" name="allergies" value="${e(viewPatient.allergies)}" class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl" />
             </div>
             <div class="sm:col-span-3 flex justify-end">
               <button type="submit" class="px-5 py-2.5 bg-teal-600 text-white font-bold rounded-xl">${e(__(req, 'save_profile'))}</button>
             </div>
           </form>
         </div>`
      : ''
  }

  <div class="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 overflow-x-auto">
    <table class="w-full ${alignTable} text-xs">
      <thead>
        <tr class="border-b border-slate-200 text-slate-500 uppercase text-[11px]">
          <th class="py-3 px-3">${e(ur ? 'ایم آر نمبر' : 'MR Number')}</th>
          <th class="py-3 px-3">${e(__(req, 'patient_col'))}</th>
          <th class="py-3 px-3">${e(ur ? 'رابطہ' : 'Contact')}</th>
          <th class="py-3 px-3">${e(__(req, 'reg_blood'))} / ${e(__(req, 'reg_gender'))}</th>
          <th class="py-3 px-3">${e(__(req, 'total_bookings'))}</th>
          <th class="py-3 px-3">${e(__(req, 'status_col'))}</th>
          <th class="py-3 px-3 ${alignEnd}">${e(__(req, 'actions_col'))}</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-slate-100">
        ${patients
          .map(
            (p) => `
          <tr>
            <td class="py-3 px-3 font-mono font-bold text-teal-700" dir="ltr">${e(p.mr_number)}</td>
            <td class="py-3 px-3 font-bold text-slate-900">${e(p.full_name)}</td>
            <td class="py-3 px-3 text-slate-600" dir="ltr">${e(p.email)}<br>${e(p.phone)}</td>
            <td class="py-3 px-3 text-slate-600"><span dir="ltr">${e(p.blood_group || '-')}</span> • ${e(p.gender ? __(req, `gender_${String(p.gender).toLowerCase()}`, p.gender) : '-')}</td>
            <td class="py-3 px-3 font-semibold text-slate-800">${Number(p.appt_count || 0)}</td>
            <td class="py-3 px-3">
              <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold ${p.status === 'active' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}">
                ${e(__(req, `status_${p.status}`, p.status))}
              </span>
            </td>
            <td class="py-3 px-3 ${alignEnd} whitespace-nowrap">
              <a href="?view=${Number(p.id)}" class="px-3 py-1.5 bg-teal-50 text-teal-800 font-bold rounded-lg border border-teal-200">${e(__(req, 'btn_edit'))}</a>
              <form method="POST" action="/admin/patients" class="inline ms-1">
                ${csrfField(req)}
                <input type="hidden" name="action" value="toggle_status" />
                <input type="hidden" name="user_id" value="${Number(p.uid)}" />
                <input type="hidden" name="new_status" value="${p.status === 'active' ? 'inactive' : 'active'}" />
                <button type="submit" class="px-3 py-1.5 rounded-lg font-bold ${p.status === 'active' ? 'bg-amber-50 text-amber-800 border border-amber-200' : 'bg-emerald-50 text-emerald-800 border border-emerald-200'}">
                  ${p.status === 'active' ? e(ur ? 'غیر فعال کریں' : 'Deactivate') : e(ur ? 'فعال کریں' : 'Activate')}
                </button>
              </form>
            </td>
          </tr>`
          )
          .join('')}
      </tbody>
    </table>
  </div>
</section>`;

  return renderPage(req, res, { pageTitle, siteSettings, bodyHtml });
});

router.post('/patients', requireRole(['admin']), async (req, res) => {
  if (!verifyCsrfToken(req)) return res.status(403).send(e(__(req, 'err_csrf')));
  const ur = isUrdu(req);
  const action = String(req.body?.action || '');

  if (action === 'toggle_status') {
    const uId = Number.parseInt(req.body?.user_id || '0', 10) || 0;
    const newStatus = req.body?.new_status === 'inactive' ? 'inactive' : 'active';
    await db.execute("UPDATE users SET status = ? WHERE id = ? AND role = 'patient'", [newStatus, uId]);
    setFlash(
      req,
      'success',
      ur
        ? `مریض کے اکاؤنٹ کی صورتحال "${__(req, `status_${newStatus}`, newStatus)}" کر دی گئی۔`
        : `Patient account status changed to ${newStatus}.`
    );
  } else if (action === 'edit_patient') {
    const pId = Number.parseInt(req.body?.patient_id || '0', 10) || 0;
    const uId = Number.parseInt(req.body?.user_id || '0', 10) || 0;
    const name = String(req.body?.full_name || '').trim();
    const phone = String(req.body?.phone || '').trim();
    const addr = String(req.body?.address || '').trim();
    const blood = String(req.body?.blood_group || '').trim();
    const gen = ['Male', 'Female', 'Other'].includes(req.body?.gender) ? req.body.gender : null;
    const allerg = String(req.body?.allergies || '').trim();

    if (name) {
      await db.withTransaction(async (conn) => {
        await conn.execute("UPDATE users SET full_name = ?, phone = ? WHERE id = ? AND role = 'patient'", [
          name,
          phone,
          uId,
        ]);
        await conn.execute('UPDATE patients SET address = ?, blood_group = ?, gender = ?, allergies = ? WHERE id = ?', [
          addr || null,
          blood || null,
          gen,
          allerg || null,
          pId,
        ]);
      });
      setFlash(
        req,
        'success',
        ur ? 'مریض کی تفصیلات کامیابی سے اپ ڈیٹ ہو گئیں۔' : 'Patient details updated successfully.'
      );
    }
  }
  return res.redirect('/admin/patients');
});

// ======================= ADMIN MESSAGES & FEEDBACK =======================
router.get('/messages', requireRole(['admin']), async (req, res) => {
  const [messages, feedbacks, siteSettings, navHtml] = await Promise.all([
    db.queryAll('SELECT * FROM contact_messages ORDER BY is_read ASC, created_at DESC'),
    db.queryAll('SELECT * FROM feedback ORDER BY created_at DESC'),
    getSiteSettings(),
    renderAdminNav(req, 'messages'),
  ]);

  const ur = isUrdu(req);
  const pageTitle = ur ? 'پیغامات و آراء — ایڈمن پورٹل' : 'Contact Messages & Feedback — Admin Portal';

  const bodyHtml = `
<section class="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
  ${navHtml}

  <div class="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 mb-8">
    <h2 class="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
      <i data-lucide="inbox" class="w-5 h-5 text-teal-600"></i>
      ${e(ur ? 'رابطہ فارم کے پیغامات' : 'Contact Form Messages')} (${messages.length})
    </h2>

    ${
      messages.length === 0
        ? `<p class="text-xs text-slate-500 py-4">${e(__(req, 'no_msgs_yet'))}</p>`
        : `<div class="space-y-3">
             ${messages
               .map(
                 (m) => `
               <div class="p-4 rounded-2xl border ${Number(m.is_read) === 0 ? 'bg-teal-50/40 border-teal-300' : 'bg-slate-50/50 border-slate-200'} flex flex-col md:flex-row md:items-center justify-between gap-4">
                 <div class="space-y-1 text-xs">
                   <div class="flex flex-wrap items-center gap-2">
                     ${
                       Number(m.is_read) === 0
                         ? `<span class="px-2 py-0.5 rounded-full bg-teal-600 text-white text-[10px] font-bold">${e(ur ? 'نیا / ان پڑھا' : 'Unread')}</span>`
                         : `<span class="px-2 py-0.5 rounded-full bg-slate-200 text-slate-700 text-[10px] font-bold">${e(ur ? 'پڑھا ہوا' : 'Read')}</span>`
                     }
                     <strong class="text-sm text-slate-900">${e(m.subject)}</strong>
                     <span class="text-slate-400" dir="ltr">• ${e(m.created_at)}</span>
                   </div>
                   <p class="text-slate-700 font-semibold">
                     ${e(ur ? 'مرسل:' : 'From:')} ${e(m.sender_name)} <span dir="ltr">&lt;${e(m.sender_email)}&gt; ${m.sender_phone ? `• ${e(m.sender_phone)}` : ''}</span>
                   </p>
                   <p class="text-slate-600 leading-relaxed">${e(m.message)}</p>
                 </div>
                 <div class="flex items-center gap-2 whitespace-nowrap">
                   <form method="POST" action="/admin/messages">
                     ${csrfField(req)}
                     <input type="hidden" name="action" value="toggle_read" />
                     <input type="hidden" name="message_id" value="${Number(m.id)}" />
                     <input type="hidden" name="is_read" value="${Number(m.is_read) === 0 ? '1' : '0'}" />
                     <button type="submit" class="px-3.5 py-1.5 rounded-xl text-xs font-bold border ${Number(m.is_read) === 0 ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-slate-700 border-slate-200'}">
                       ${Number(m.is_read) === 0 ? e(ur ? 'پڑھا ہوا قرار دیں' : 'Mark as Read') : e(ur ? 'ناخواندہ قرار دیں' : 'Mark Unread')}
                     </button>
                   </form>
                   <form method="POST" action="/admin/messages" onsubmit="return confirm(${e(JSON.stringify(ur ? 'کیا آپ یہ پیغام حذف کرنا چاہتے ہیں؟' : 'Delete this message?'))});">
                     ${csrfField(req)}
                     <input type="hidden" name="action" value="delete_message" />
                     <input type="hidden" name="message_id" value="${Number(m.id)}" />
                     <button type="submit" class="px-3.5 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold">${e(__(req, 'btn_delete'))}</button>
                   </form>
                 </div>
               </div>`
               )
               .join('')}
           </div>`
    }
  </div>

  <div class="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
    <h2 class="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
      <i data-lucide="star" class="w-5 h-5 text-amber-500"></i>
      ${e(ur ? 'مریضوں کی آراء و تجربات' : 'Patient Feedback & Testimonials')} (${feedbacks.length})
    </h2>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      ${feedbacks
        .map(
          (f) => `
        <div class="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 text-xs flex flex-col justify-between gap-3">
          <div>
            <div class="flex items-center justify-between mb-1">
              <strong class="text-slate-900">${e(f.patient_name)} (<span dir="ltr">${Number(f.rating)}★</span>)</strong>
              <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${Number(f.is_approved) === 1 ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'}">
                ${Number(f.is_approved) === 1 ? e(ur ? 'شائع شدہ' : 'Published') : e(ur ? 'مخفی' : 'Hidden')}
              </span>
            </div>
            <p class="text-[11px] text-teal-700 font-semibold mb-1">${e(deptLabel(req, String(f.department || '').charAt(0).toUpperCase() + String(f.department || '').slice(1)))} • ${e(f.treatment || (ur ? 'طبی علاج' : 'Clinical Care'))}</p>
            <p class="text-slate-600 italic">"${e(f.comments)}"</p>
          </div>
          <div class="flex justify-end gap-2 pt-2 border-t border-slate-200">
            <form method="POST" action="/admin/messages">
              ${csrfField(req)}
              <input type="hidden" name="action" value="toggle_feedback" />
              <input type="hidden" name="feedback_id" value="${Number(f.id)}" />
              <input type="hidden" name="is_approved" value="${Number(f.is_approved) === 1 ? '0' : '1'}" />
              <button type="submit" class="px-3 py-1 bg-white border border-slate-200 rounded-lg font-bold text-slate-700">
                ${Number(f.is_approved) === 1 ? e(ur ? 'مخفی کریں' : 'Hide') : e(ur ? 'شائع کریں' : 'Publish')}
              </button>
            </form>
            <form method="POST" action="/admin/messages" onsubmit="return confirm(${e(JSON.stringify(ur ? 'کیا آپ یہ رائے حذف کرنا چاہتے ہیں؟' : 'Delete this feedback?'))});">
              ${csrfField(req)}
              <input type="hidden" name="action" value="delete_feedback" />
              <input type="hidden" name="feedback_id" value="${Number(f.id)}" />
              <button type="submit" class="px-3 py-1 bg-rose-50 border border-rose-200 rounded-lg font-bold text-rose-700">${e(__(req, 'btn_delete'))}</button>
            </form>
          </div>
        </div>`
        )
        .join('')}
    </div>
  </div>
</section>`;

  return renderPage(req, res, { pageTitle, siteSettings, bodyHtml });
});

router.post('/messages', requireRole(['admin']), async (req, res) => {
  if (!verifyCsrfToken(req)) return res.status(403).send(e(__(req, 'err_csrf')));
  const ur = isUrdu(req);
  const action = String(req.body?.action || '');

  if (action === 'toggle_read') {
    const id = Number.parseInt(req.body?.message_id || '0', 10) || 0;
    const isRead = Number.parseInt(req.body?.is_read || '1', 10) ? 1 : 0;
    await db.execute('UPDATE contact_messages SET is_read = ? WHERE id = ?', [isRead, id]);
    setFlash(
      req,
      'success',
      ur
        ? isRead
          ? 'پیغام پڑھا ہوا قرار دے دیا گیا۔'
          : 'پیغام ناخواندہ قرار دے دیا گیا۔'
        : isRead
          ? 'Message marked as read.'
          : 'Message marked as unread.'
    );
  } else if (action === 'delete_message') {
    const id = Number.parseInt(req.body?.message_id || '0', 10) || 0;
    await db.execute('DELETE FROM contact_messages WHERE id = ?', [id]);
    setFlash(req, 'success', ur ? 'رابطہ پیغام حذف کر دیا گیا۔' : 'Contact message deleted.');
  } else if (action === 'toggle_feedback') {
    const id = Number.parseInt(req.body?.feedback_id || '0', 10) || 0;
    const app = Number.parseInt(req.body?.is_approved || '1', 10) ? 1 : 0;
    await db.execute('UPDATE feedback SET is_approved = ? WHERE id = ?', [app, id]);
    setFlash(req, 'success', ur ? 'رائے کی اشاعت کی حیثیت اپ ڈیٹ کر دی گئی۔' : 'Feedback visibility updated.');
  } else if (action === 'delete_feedback') {
    const id = Number.parseInt(req.body?.feedback_id || '0', 10) || 0;
    await db.execute('DELETE FROM feedback WHERE id = ?', [id]);
    setFlash(req, 'success', ur ? 'رائے حذف کر دی گئی۔' : 'Feedback deleted.');
  }

  return res.redirect('/admin/messages');
});

// ======================= ADMIN WEBSITE CONTENT =======================
function getContentFields(req) {
  return isUrdu(req)
    ? {
        hospital_name: 'ہسپتال کا نام',
        hospital_tagline: 'ذیلی ٹیگ لائن / مقام',
        ticker_status: 'ٹاپ ایمرجنسی پٹی کا متن',
        hero_title_1: 'مرکزی سرخی (پہلی سطر)',
        hero_title_2: 'مرکزی سرخی (دوسری سطر)',
        hero_description: 'مرکزی تعارفی پیراگراف',
        emergency_phone: 'ایمرجنسی ہیلپ لائن نمبر',
        mobile_whatsapp: 'موبائل / واٹس ایپ نمبر',
        clinic_hours: 'کلینک و او پی ڈی کے اوقاتِ کار',
        hospital_address: 'ہسپتال کا مکمل پتہ',
      }
    : {
        hospital_name: 'Hospital Brand Name',
        hospital_tagline: 'Campus Sub-Tagline',
        ticker_status: 'Top Emergency Ticker Text',
        hero_title_1: 'Hero Headline Line 1',
        hero_title_2: 'Hero Headline Line 2',
        hero_description: 'Hero Description Paragraph',
        emergency_phone: 'Emergency Hotline Number',
        mobile_whatsapp: 'Mobile / WhatsApp Number',
        clinic_hours: 'Clinic & OPD Working Hours',
        hospital_address: 'Hospital Physical Address',
      };
}

router.get('/content', requireRole(['admin']), async (req, res) => {
  const [siteSettings, navHtml] = await Promise.all([getSiteSettings(), renderAdminNav(req, 'content')]);
  const fields = getContentFields(req);
  const ur = isUrdu(req);
  const pageTitle = ur ? 'ویب سائٹ مواد کا انتظام — ایڈمن پورٹل' : 'Manage Website Content — Admin Portal';

  const bodyHtml = `
<section class="py-10 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
  ${navHtml}

  <div class="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8">
    <h2 class="text-lg font-bold text-slate-900 mb-1">${e(__(req, 'site_content_title'))}</h2>
    <p class="text-xs text-slate-500 mb-6">${e(ur ? 'یہاں محفوظ کی گئی تبدیلیاں براہِ راست ہیلتھ اینڈ کیئر کی عوامی ویب سائٹ پر مائی ایس کیو ایل سے اپ ڈیٹ ہو جاتی ہیں۔' : 'Changes saved here update the public Health and Care website pages dynamically from MySQL.')}</p>

    <form method="POST" action="/admin/content" class="space-y-4 text-xs">
      ${csrfField(req)}
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        ${Object.entries(fields)
          .map(
            ([key, label]) => `
          <div class="${key === 'hero_description' || key === 'hospital_address' ? 'sm:col-span-2' : ''}">
            <label class="block font-bold text-slate-700 mb-1">${e(label)}</label>
            ${
              key === 'hero_description'
                ? `<textarea name="${e(key)}" rows="3" required class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl">${e(siteSettings[key] || '')}</textarea>`
                : `<input type="text" name="${e(key)}" required value="${e(siteSettings[key] || '')}" class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl" />`
            }
          </div>`
          )
          .join('')}
      </div>
      <div class="pt-2">
        <button type="submit" class="px-6 py-3 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-xl shadow transition">
          ${e(__(req, 'save_content_btn'))}
        </button>
      </div>
    </form>
  </div>
</section>`;

  return renderPage(req, res, { pageTitle, siteSettings, bodyHtml });
});

router.post('/content', requireRole(['admin']), async (req, res) => {
  if (!verifyCsrfToken(req)) return res.status(403).send(e(__(req, 'err_csrf')));
  const fields = getContentFields(req);
  const ur = isUrdu(req);

  for (const key of Object.keys(fields)) {
    if (req.body && Object.prototype.hasOwnProperty.call(req.body, key)) {
      await db.execute(
        `INSERT INTO site_settings (setting_key, setting_value) VALUES (?, ?)
         ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value)`,
        [key, String(req.body[key] || '').trim()]
      );
    }
  }
  setFlash(
    req,
    'success',
    ur
      ? 'ویب سائٹ مواد کی ترتیبات محفوظ اور شائع کر دی گئیں۔'
      : 'Website content settings saved and published immediately.'
  );
  return res.redirect('/admin/content');
});

module.exports = router;
