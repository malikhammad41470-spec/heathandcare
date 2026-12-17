/**
 * Health and Care — Public Pages Router
 * Replaces: index.php, about.php, services.php, doctors.php, appointments.php, contact.php
 */

const crypto = require('crypto');
const express = require('express');
const db = require('../config/database');
const {
  __,
  isUrdu,
  statusLabel,
  deptLabel,
  doctorDisplayName,
  expDisplay,
} = require('../includes/i18n');
const {
  e,
  csrfField,
  verifyCsrfToken,
  currentUser,
  getSiteSettings,
} = require('../includes/auth');
const { renderPage } = require('../includes/layout');
const { renderHomeHtml } = require('../views/home');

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

// Home Landing Page
router.get(['/', '/index.html'], async (req, res) => {
  try {
    const html = await renderHomeHtml(req);
    return res.send(html);
  } catch (err) {
    console.error('[Home Render Error]', err);
    return res.status(500).send('Unable to load Health and Care landing page.');
  }
});

// About Us
router.get('/about', async (req, res) => {
  const siteSettings = await getSiteSettings();
  const docRow = await db.queryOne('SELECT COUNT(*) AS cnt FROM doctors WHERE is_available = 1');
  const patRow = await db.queryOne('SELECT COUNT(*) AS cnt FROM patients');
  const docCount = Number(docRow?.cnt || 0);
  const patCount = Number(patRow?.cnt || 0);
  const ur = isUrdu(req);

  const pageTitle = ur
    ? 'ہمارے بارے میں — ہیلتھ اینڈ کیئر ہسپتال، کوٹ سلطان، لیہ'
    : 'About Us — Health and Care Hospital, Kot Sultan, Layyah';

  const bodyHtml = `
<section class="py-14 px-4 sm:px-6 lg:px-8 mesh-gradient-hero">
  <div class="max-w-6xl mx-auto">
    <div class="text-center max-w-3xl mx-auto mb-12">
      <span class="px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-teal-50 text-teal-800 border border-teal-200/80">
        ${e(__(req, 'about_badge'))}
      </span>
      <h1 class="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3 tracking-tight">
        ${e(__(req, 'about_heading'))}
      </h1>
      <p class="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
        ${e(ur ? __(req, 'hero_subtitle') : siteSettings.hero_description)}
      </p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
      <div class="glass-card rounded-3xl p-7 bg-white border border-slate-200">
        <div class="w-12 h-12 rounded-2xl bg-teal-600 text-white flex items-center justify-center mb-4">
          <i data-lucide="shield-check" class="w-6 h-6"></i>
        </div>
        <h3 class="text-lg font-bold text-slate-900 mb-2">${e(__(req, 'about_phc_title'))}</h3>
        <p class="text-xs text-slate-600 leading-relaxed">${e(__(req, 'about_phc_desc'))}</p>
      </div>
      <div class="glass-card rounded-3xl p-7 bg-white border border-slate-200">
        <div class="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center mb-4">
          <i data-lucide="users" class="w-6 h-6"></i>
        </div>
        <h3 class="text-lg font-bold text-slate-900 mb-2">${e(String(docCount))}+ ${e(__(req, 'about_docs_title'))}</h3>
        <p class="text-xs text-slate-600 leading-relaxed">${e(__(req, 'about_docs_desc'))}</p>
      </div>
      <div class="glass-card rounded-3xl p-7 bg-white border border-slate-200">
        <div class="w-12 h-12 rounded-2xl bg-sky-600 text-white flex items-center justify-center mb-4">
          <i data-lucide="heart-pulse" class="w-6 h-6"></i>
        </div>
        <h3 class="text-lg font-bold text-slate-900 mb-2">${e(__(req, 'about_er_title'))}</h3>
        <p class="text-xs text-slate-600 leading-relaxed">${e(__(req, 'about_er_desc'))}</p>
      </div>
    </div>

    <div class="bg-slate-900 text-white rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
      <div class="space-y-2">
        <span class="text-xs font-bold uppercase tracking-wider text-teal-400">${e(__(req, 'about_loc_hours'))}</span>
        <h2 class="text-2xl font-bold">${e(ur ? __(req, 'top_ticker_address') : siteSettings.hospital_address)}</h2>
        <p class="text-xs text-slate-300">
          ${e(ur ? __(req, 'clinic_hours_ur') : siteSettings.clinic_hours)} • ${e(__(req, 'about_reg_pats'))}: ${e(String(patCount))}
        </p>
      </div>
      <div class="flex gap-3">
        <a href="/appointments" class="px-5 py-3 bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs rounded-xl transition">
          ${e(__(req, 'nav_book'))}
        </a>
        <a href="/contact" class="px-5 py-3 bg-white/10 hover:bg-white/20 text-white font-bold text-xs rounded-xl transition">
          ${e(__(req, 'about_contact_desk'))}
        </a>
      </div>
    </div>
  </div>
</section>`;

  return renderPage(req, res, { pageTitle, siteSettings, bodyHtml });
});

// Services
router.get('/services', async (req, res) => {
  const siteSettings = await getSiteSettings();
  const ur = isUrdu(req);
  const pageTitle = ur
    ? 'طبی خدمات — ہیلتھ اینڈ کیئر ہسپتال، کوٹ سلطان'
    : 'Medical Services — Health and Care Hospital';

  const services = ur
    ? [
        ['آن لائن ویڈیو کنسلٹیشن', 'ڈیجیٹل کلینک', 'video', 'general', 'گھر بیٹھے ویڈیو کال پر ہمارے ماہر ڈاکٹرز سے مشورہ کریں اور ڈیجیٹل نسخہ براہِ راست اپنے پورٹل پر حاصل کریں۔'],
        ['کمپیوٹرائزڈ لیب و الٹراساؤنڈ', 'مستند تشخیصی لیب', 'microscope', 'general', 'آٹومیٹڈ بائیو کیمسٹری، سی بی سی، ڈینگی این ایس ون، ٹائیفائیڈ، کلر ڈوپلر الٹراساؤنڈ اور ڈیجیٹل ایکسرے کی سہولت۔'],
        ['کارڈیالوجی و ایمرجنسی ای سی جی', 'مرکزِ امراضِ قلب', 'heart', 'cardiology', '12 لیڈ ای سی جی، 2D ایکو کارڈیوگرافی، بلڈ پریشر کنٹرول اور دل کی ہنگامی کیفیت کا فوری علاج۔'],
        ['نیورو سرجری و مہرہ کیئر', 'دماغ و مہرے کا مرکز', 'activity', 'neurology', 'لنگڑی کا درد (سیاٹیکا)، مہروں کا دباؤ، شدید آدھے سر کا درد اور فالج کی جدید بحالیِ صحت۔'],
        ['آرتھوپیڈکس و فریکچر کیئر', 'ہڈی و جوڑ کی نگہداشت', 'bone', 'orthopedics', '24 گھنٹے ٹراما سرجری، فریکچر پلستر، جوڑوں کے درد کا علاج اور مکمل فزیوتھراپی یونٹ۔'],
        ['امراضِ اطفال و چائلڈ کیئر', 'ماں اور بچے کی صحت', 'baby', 'pediatrics', 'نوزائیدہ بچوں کے یرقان کی فوٹو تھراپی، حفاظتی ٹیکہ جات اور بچوں کے سانس و نمونیہ کا علاج۔'],
      ]
    : [
        ['Online Telehealth Consults', 'Digital Clinic', 'video', 'general', 'Consult our specialists remotely via video call with digital prescriptions delivered directly to your portal.'],
        ['Computerized Lab & Ultrasound', 'Certified Diagnostic Lab', 'microscope', 'general', 'Automated blood chemistry, CBC, Dengue NS1, Typhoid, Color Doppler Ultrasound, and Digital X-Ray.'],
        ['Cardiology & Emergency ECG', 'Heart Health Center', 'heart', 'cardiology', '12-lead ECG, 2D Echocardiography, hypertension care, and acute cardiac trauma stabilization.'],
        ['Neurosurgery & Spine Care', 'Brain & Spine Center', 'activity', 'neurology', 'Sciatica, spinal disc slip solutions, chronic migraine care, and stroke rehabilitation.'],
        ['Orthopedics & Fracture Care', 'Bone & Joint Care', 'bone', 'orthopedics', '24/7 trauma surgery, fracture casting, arthritis management, and physiotherapy unit.'],
        ['Pediatrics & Child Care', 'Mother & Child Care', 'baby', 'pediatrics', 'Neonatal jaundice phototherapy, EPI immunizations, and pediatric respiratory management.'],
      ];

  const bodyHtml = `
<section class="py-14 px-4 sm:px-6 lg:px-8 mesh-gradient-hero">
  <div class="max-w-7xl mx-auto">
    <div class="text-center max-w-3xl mx-auto mb-12">
      <span class="px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-teal-50 text-teal-800 border border-teal-200/80">
        ${e(__(req, 'srv_badge'))}
      </span>
      <h1 class="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3 tracking-tight">
        ${e(__(req, 'srv_heading'))}
      </h1>
      <p class="text-slate-600 text-sm mt-2">${e(__(req, 'srv_sub'))}</p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
      ${services
        .map(
          ([title, tag, icon, dept, desc]) => `
        <div class="glass-card rounded-2xl p-7 bg-white border border-slate-200/80 flex flex-col justify-between">
          <div>
            <div class="w-12 h-12 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center mb-5">
              <i data-lucide="${e(icon)}" class="w-6 h-6"></i>
            </div>
            <span class="text-xs font-bold uppercase tracking-wider text-teal-700">${e(tag)}</span>
            <h3 class="text-xl font-bold text-slate-900 mt-1 mb-2">${e(title)}</h3>
            <p class="text-xs text-slate-600 leading-relaxed mb-6">${e(desc)}</p>
          </div>
          <a href="/appointments?department=${encodeURIComponent(dept)}" class="w-full py-2.5 px-4 rounded-xl bg-slate-50 hover:bg-teal-600 hover:text-white text-slate-700 font-bold text-xs transition border border-slate-200 flex items-center justify-center gap-1.5">
            <span>${e(__(req, 'srv_book_btn'))}</span>
            <i data-lucide="${ur ? 'arrow-left' : 'arrow-right'}" class="w-3.5 h-3.5"></i>
          </a>
        </div>`
        )
        .join('')}
    </div>
  </div>
</section>`;

  return renderPage(req, res, { pageTitle, siteSettings, bodyHtml });
});

// Specialist Doctors Directory
router.get('/doctors', async (req, res) => {
  const siteSettings = await getSiteSettings();
  const ur = isUrdu(req);
  const deptFilter = String(req.query?.dept || 'all').trim();

  const doctors =
    deptFilter && deptFilter !== 'all'
      ? await db.queryAll('SELECT * FROM doctors WHERE is_available = 1 AND dept_id = ? ORDER BY id ASC', [deptFilter])
      : await db.queryAll('SELECT * FROM doctors WHERE is_available = 1 ORDER BY id ASC');

  const depts = ur
    ? {
        all: 'تمام شعبہ جات',
        cardiology: 'امراضِ قلب',
        neurology: 'نیورو سرجری',
        pediatrics: 'امراضِ اطفال',
        orthopedics: 'ہڈی و جوڑ',
        dermatology: 'امراضِ جلد',
        general: 'جنرل میڈیسن',
      }
    : {
        all: 'All Specialties',
        cardiology: 'Cardiology',
        neurology: 'Neurosurgery',
        pediatrics: 'Pediatrics',
        orthopedics: 'Orthopedics',
        dermatology: 'Dermatology',
        general: 'General Medicine',
      };

  const docUrMeta = {
    'dr-muhammad-tariq': {
      name: 'پروفیسر ڈاکٹر محمد طارق، MBBS, FCPS',
      title: 'پروفیسر و سینئر انٹرونشنل کارڈیالوجسٹ',
      spec: 'انٹرونشنل کارڈیالوجی و ہارٹ کیئر',
      bio: 'دل کے امراض، اینجیوگرافی، ہنگامی اینجیو پلاسٹی، ہارٹ اٹیک کے فوری علاج اور 2D ایکو کارڈیوگرافی کے نامور ماہر۔',
    },
    'dr-ayesha-siddiqa': {
      name: 'ڈاکٹر عائشہ صدیقہ، MBBS, FCPS',
      title: 'کنسلٹنٹ پیڈیاٹریشن و نوزائیدہ بچوں کی ماہر',
      spec: 'امراضِ اطفال، نوزائیدہ نگہداشت و حفاظتی ٹیکے',
      bio: 'بچوں کی جسمانی نشوونما، حفاظتی ٹیکہ جات، نوزائیدہ بچوں کی دیکھ بھال اور نمونیہ کے ہمدردانہ علاج کی ماہر۔',
    },
    'dr-yasmin-rashid': {
      name: 'پروفیسر ڈاکٹر یاسمین راشد، MBBS, FRCOG, FCPS',
      title: 'پروفیسر و کنسلٹنٹ سرجن',
      spec: 'سرجیکل کیئر، ہڈی جوڑ و ٹراما مینجمنٹ',
      bio: 'سرجیکل نگہداشت، ہنگامی ٹراما کیئر، ہڈیوں کے فریکچر اور خواتین کی صحت کے شعبے میں طویل تجربہ کار لیڈر۔',
    },
    'dr-asif-ali': {
      name: 'ڈاکٹر آصف علی، MBBS, FCPS',
      title: 'کنسلٹنٹ نیورو سرجن و مہرہ سپیشلسٹ',
      spec: 'نیورو سرجری، مہرہ سرجری و مائیگرین کیئر',
      bio: 'مہروں کی اینڈوسکوپک سرجری، سر کی چوٹ (ٹراما)، فالج کی بحالی اور شدید مائیگرین کے جدید طریقہ علاج کے ماہر۔',
    },
    'dr-sania-nishtar': {
      name: 'ڈاکٹر ثانیہ نشتر، MBBS, FRCP, PhD',
      title: 'کنسلٹنٹ کارڈیالوجسٹ و احتیاطی صحت ماہر',
      spec: 'احتیاطی صحت، جلد کی الرجی و میٹابولک کیئر',
      bio: 'امراضِ قلب کی احتیاطی تدابیر، ہائی بلڈ پریشر کنٹرول، جلد و میٹابولک امراض کی عالمی سطح پر تسلیم شدہ ماہر۔',
    },
    'dr-faisal-sultan': {
      name: 'ڈاکٹر فیصل سلطان، MBBS, Dipl. ABIM',
      title: 'کنسلٹنٹ فزیشن و شوگر سپیشلسٹ',
      spec: 'انٹرنل میڈیسن، ذیابیطس و متعدی امراض',
      bio: 'شوگر کے پیچیدہ مسائل، موسمی بخار (ٹائیفائیڈ، ڈینگی، ہیپاٹائٹس) اور انٹرنل میڈیسن کے سینئر فزیشن۔',
    },
  };

  const pageTitle = ur ? 'ماہر ڈاکٹرز — ہیلتھ اینڈ کیئر ہسپتال' : 'Specialist Doctors — Health and Care Hospital';

  const bodyHtml = `
<section class="py-14 px-4 sm:px-6 lg:px-8 mesh-gradient-hero">
  <div class="max-w-7xl mx-auto">
    <div class="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-5">
      <div>
        <span class="px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-teal-50 text-teal-800 border border-teal-200">
          ${e(__(req, 'doc_badge'))}
        </span>
        <h1 class="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3 tracking-tight">
          ${e(__(req, 'doc_heading'))}
        </h1>
        <p class="text-slate-600 text-sm mt-1">${e(__(req, 'doc_sub'))}</p>
      </div>
      <div class="flex flex-wrap gap-2">
        ${Object.entries(depts)
          .map(
            ([key, label]) => `
          <a href="/doctors?dept=${encodeURIComponent(key)}" class="py-2 px-4 rounded-xl text-xs font-bold transition ${deptFilter === key ? 'bg-teal-700 text-white shadow' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'}">
            ${e(label)}
          </a>`
          )
          .join('')}
      </div>
    </div>

    ${
      doctors.length === 0
        ? `<div class="bg-white rounded-2xl p-10 text-center border border-slate-200 text-xs text-slate-500">
             ${e(__(req, 'doc_none'))}
           </div>`
        : `<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
             ${doctors
               .map((doc) => {
                 const meta = ur ? docUrMeta[doc.slug] || null : null;
                 const dName = meta?.name || doc.full_name;
                 const dTitle = meta?.title || doc.title;
                 const dSpec = meta?.spec || doc.specialization;
                 const dBio = meta?.bio || doc.bio;
                 return `
                 <div class="glass-card rounded-2xl overflow-hidden bg-white border border-slate-200/80 flex flex-col justify-between">
                   <div class="relative h-64 bg-slate-100 overflow-hidden">
                     <img src="/${e(String(doc.avatar).replace(/^\/+/, ''))}" alt="${e(dName)}" class="w-full h-full object-cover object-top" onerror="this.src='/images/dr-tariq.jpg'" />
                     <div class="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent"></div>
                     <div class="absolute top-3 inset-x-3 flex items-center justify-between gap-2">
                       <span class="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-white/95 text-teal-800 truncate" dir="ltr">
                         ${e(doc.working_days)} • ${e(doc.working_hours)}
                       </span>
                       <span class="px-2.5 py-0.5 rounded-full text-[10px] font-medium bg-slate-900/85 text-white shrink-0">
                         ${e(deptLabel(req, doc.department))}
                       </span>
                     </div>
                     <div class="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs">
                       <span class="bg-black/50 px-2.5 py-1 rounded-full font-bold" dir="ltr">★ ${e(Number(doc.rating).toFixed(2))} (${e(String(doc.reviews_count))})</span>
                       <span class="bg-emerald-600/95 px-2 py-0.5 rounded text-[11px] font-semibold">${e(expDisplay(req, doc.experience))}</span>
                     </div>
                   </div>
                   <div class="p-5 flex-1 flex flex-col justify-between">
                     <div>
                       <div class="flex items-center justify-between mb-1">
                         <p class="text-[11px] font-semibold text-teal-700 uppercase">${e(dSpec)}</p>
                         <span class="text-xs font-bold bg-teal-50 text-teal-800 border border-teal-200 px-2 py-0.5 rounded" dir="ltr">${e(doc.fee_display)}</span>
                       </div>
                       <h3 class="text-base font-bold text-slate-900">${e(dName)}</h3>
                       <p class="text-xs font-medium text-slate-600 mb-2">${e(dTitle)}</p>
                       <p class="text-xs text-slate-500 mb-4 leading-relaxed">${e(dBio)}</p>
                     </div>
                     <a href="/appointments?doctor_id=${Number(doc.id)}&department=${encodeURIComponent(doc.dept_id)}" class="w-full py-2.5 px-4 bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white text-xs font-bold rounded-xl shadow text-center flex items-center justify-center gap-1.5">
                       <i data-lucide="calendar-check" class="w-4 h-4"></i>
                       <span>${e(__(req, 'doc_book_btn'))}</span>
                     </a>
                   </div>
                 </div>`;
               })
               .join('')}
           </div>`
    }
  </div>
</section>`;

  return renderPage(req, res, { pageTitle, siteSettings, bodyHtml });
});

// Standalone Appointments Page
const TIME_SLOTS = ['09:00 AM', '10:30 AM', '11:45 AM', '03:00 PM', '04:30 PM', '06:00 PM'];

async function renderAppointmentsView(req, res, { errors = [], bookedAppt = null, posted = {} }) {
  const siteSettings = await getSiteSettings();
  const doctors = await db.queryAll('SELECT * FROM doctors WHERE is_available = 1 ORDER BY id ASC');
  const authUser = currentUser(req);
  const preDoctorId = Number.parseInt(req.query?.doctor_id || posted.doctor_id || '0', 10) || 0;
  const preDept = String(req.query?.department || '').trim();
  const ur = isUrdu(req);
  const today = todayYmd();
  const pageTitle = ur ? 'اپائنٹمنٹ بک کریں — ہیلتھ اینڈ کیئر ہسپتال' : 'Book Appointment — Health and Care Hospital';

  const patNameVal = posted.patient_name ?? (authUser?.full_name || '');
  const patEmailVal = posted.patient_email ?? (authUser?.email || '');
  const patPhoneVal = posted.patient_phone ?? (authUser?.phone || '');
  const patAddrVal = posted.patient_address ?? '';
  const patDateVal = posted.appointment_date ?? today;
  const patMsgVal = posted.message ?? '';

  const bodyHtml = `
<section class="py-14 px-4 sm:px-6 lg:px-8 mesh-gradient-hero">
  <div class="max-w-3xl mx-auto">
    <div class="bg-white rounded-3xl shadow-2xl border border-slate-200 p-7 sm:p-10">
      <div class="mb-6">
        <span class="px-3 py-1 bg-teal-50 text-teal-800 text-xs font-bold rounded-lg border border-teal-200">
          ${e(__(req, 'appt_badge'))}
        </span>
        <h1 class="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">${e(__(req, 'appt_heading'))}</h1>
        <p class="text-xs text-slate-500">${e(__(req, 'appt_sub'))}</p>
      </div>

      ${
        bookedAppt
          ? `<div class="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 space-y-2 mb-6">
               <p class="text-base font-extrabold">${e(__(req, 'appt_reserved'))} <span dir="ltr">${e(bookedAppt.token)}</span></p>
               <p class="text-xs">${e(__(req, 'doctor_col'))}: <strong>${e(bookedAppt.doctor)}</strong> (${e(deptLabel(req, bookedAppt.dept))})</p>
               <p class="text-xs">${e(__(req, 'schedule_col'))}: <strong dir="ltr">${e(bookedAppt.date)} @ ${e(bookedAppt.time)}</strong> • ${e(bookedAppt.fee)}</p>
               <p class="text-xs">${e(__(req, 'status_col'))}: <span class="px-2 py-0.5 rounded bg-amber-100 text-amber-800 font-bold">${e(statusLabel(req, bookedAppt.status))}</span></p>
             </div>`
          : ''
      }

      ${
        errors.length > 0
          ? `<div class="mb-5 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs space-y-1">
               ${errors.map((err) => `<p>• ${e(err)}</p>`).join('')}
             </div>`
          : ''
      }

      <form method="POST" action="/appointments" class="space-y-4">
        ${csrfField(req)}
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">${e(__(req, 'appt_pat_name'))}</label>
            <input type="text" dir="auto" name="patient_name" required value="${e(patNameVal)}" placeholder="${e(__(req, 'reg_name_ph'))}" class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs" />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">${e(__(req, 'reg_email'))}</label>
            <input type="email" dir="ltr" name="patient_email" required value="${e(patEmailVal)}" placeholder="${e(__(req, 'reg_email_ph'))}" class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs" />
          </div>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">${e(__(req, 'reg_phone'))}</label>
            <input type="tel" dir="ltr" name="patient_phone" required value="${e(patPhoneVal)}" placeholder="${e(__(req, 'reg_phone_ph'))}" class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs" />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">${e(__(req, 'appt_address_lbl'))}</label>
            <input type="text" dir="auto" name="patient_address" value="${e(patAddrVal)}" placeholder="${e(__(req, 'appt_address_ph'))}" class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs" />
          </div>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">${e(__(req, 'appt_select_doc'))}</label>
            <select name="doctor_id" required class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold">
              ${doctors
                .map((d) => {
                  const sel = preDoctorId === Number(d.id) || (preDept && d.dept_id === preDept) ? 'selected' : '';
                  return `<option value="${Number(d.id)}" ${sel}>${e(doctorDisplayName(req, d.slug, d.full_name))} (${e(deptLabel(req, d.department))} — ${e(d.fee_display)})</option>`;
                })
                .join('')}
            </select>
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">${e(__(req, 'appt_visit_mode'))}</label>
            <select name="visit_type" class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold">
              <option value="Hospital OPD (Kot Sultan)" ${posted.visit_type === 'Hospital OPD (Kot Sultan)' ? 'selected' : ''}>${e(__(req, 'visit_opd'))}</option>
              <option value="Online Telehealth Video" ${posted.visit_type === 'Online Telehealth Video' ? 'selected' : ''}>${e(__(req, 'visit_tele'))}</option>
            </select>
          </div>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">${e(__(req, 'appt_date'))}</label>
            <input type="date" name="appointment_date" required min="${today}" value="${e(patDateVal)}" class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs" />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">${e(__(req, 'appt_time'))}</label>
            <select name="appointment_time" required class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold" dir="ltr">
              ${TIME_SLOTS.map((ts) => `<option value="${e(ts)}" ${posted.appointment_time === ts ? 'selected' : ''}>${e(ts)}</option>`).join('')}
            </select>
          </div>
        </div>
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">${e(__(req, 'appt_msg'))}</label>
          <textarea name="message" dir="auto" rows="3" placeholder="${e(__(req, 'appt_msg_ph'))}" class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs">${e(patMsgVal)}</textarea>
        </div>
        <button type="submit" class="w-full py-3.5 bg-gradient-to-r from-teal-600 to-teal-800 hover:from-teal-700 hover:to-teal-900 text-white font-bold text-xs rounded-xl shadow-lg transition">
          ${e(__(req, 'appt_submit'))}
        </button>
      </form>
    </div>
  </div>
</section>`;

  return renderPage(req, res, { pageTitle, siteSettings, bodyHtml });
}

router.get('/appointments', (req, res) => renderAppointmentsView(req, res, {}));

router.post('/appointments', async (req, res) => {
  if (!verifyCsrfToken(req)) {
    return res.status(403).send(e(__(req, 'err_csrf')));
  }

  const name = String(req.body?.patient_name || '').trim();
  const email = String(req.body?.patient_email || '').trim();
  const phone = String(req.body?.patient_phone || '').trim();
  const address = String(req.body?.patient_address || '').trim();
  const docId = Number.parseInt(req.body?.doctor_id || '0', 10) || 0;
  const date = String(req.body?.appointment_date || '').trim();
  const time = String(req.body?.appointment_time || '').trim();
  const visit = String(req.body?.visit_type || 'Hospital OPD (Kot Sultan)').trim();
  const msg = String(req.body?.message || '').trim();

  const errors = [];
  if (name.length < 2) errors.push(__(req, 'err_req_name'));
  if (!isValidEmail(email)) errors.push(__(req, 'err_req_email'));
  if (phone.length < 7) errors.push(__(req, 'err_req_phone'));
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date < todayYmd()) errors.push(__(req, 'err_req_date'));
  if (!TIME_SLOTS.includes(time)) errors.push(__(req, 'err_req_time'));

  const doc = await db.queryOne('SELECT * FROM doctors WHERE id = ? AND is_available = 1 LIMIT 1', [docId]);
  if (!doc) errors.push(__(req, 'err_req_doc'));

  let bookedAppt = null;
  if (errors.length === 0) {
    const conflict = await db.queryOne(
      "SELECT id FROM appointments WHERE doctor_id = ? AND appointment_date = ? AND appointment_time = ? AND status IN ('Pending','Approved') LIMIT 1",
      [doc.id, date, time]
    );
    if (conflict) {
      errors.push(__(req, 'err_slot_taken'));
    } else {
      let patientId = currentUser(req)?.patient_id || null;
      if (!patientId) {
        const pf = await db.queryOne(
          'SELECT p.id FROM patients p INNER JOIN users u ON u.id = p.user_id WHERE u.email = ? LIMIT 1',
          [email]
        );
        if (pf) patientId = Number(pf.id);
      }
      let token = '';
      for (;;) {
        token = 'HC-' + crypto.randomInt(100000, 1000000);
        const dup = await db.queryOne('SELECT id FROM appointments WHERE token_code = ? LIMIT 1', [token]);
        if (!dup) break;
      }
      await db.execute(
        `INSERT INTO appointments (token_code, patient_id, doctor_id, patient_name, patient_email, patient_phone, patient_address, department, visit_type, appointment_date, appointment_time, message, status)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Pending')`,
        [token, patientId, doc.id, name, email, phone, address || null, doc.department, visit, date, time, msg || null]
      );
      bookedAppt = {
        token,
        doctor: doc.full_name,
        dept: doc.department,
        date,
        time,
        fee: doc.fee_display,
        status: 'Pending',
      };
    }
  }

  return renderAppointmentsView(req, res, { errors, bookedAppt, posted: bookedAppt ? {} : req.body });
});

// Contact Us
async function renderContactView(req, res, { errors = [], successMsg = '', form = {} }) {
  const siteSettings = await getSiteSettings();
  const ur = isUrdu(req);
  const f = {
    name: form.name || '',
    email: form.email || '',
    phone: form.phone || '',
    subject: form.subject || '',
    message: form.message || '',
  };
  const pageTitle = ur ? 'رابطہ کریں — ہیلتھ اینڈ کیئر ہسپتال' : 'Contact Us — Health and Care Hospital';

  const bodyHtml = `
<section class="py-14 px-4 sm:px-6 lg:px-8 mesh-gradient-hero">
  <div class="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
    <div class="lg:col-span-5 space-y-5">
      <span class="px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-teal-50 text-teal-800 border border-teal-200">
        ${e(__(req, 'contact_badge'))}
      </span>
      <h1 class="text-3xl font-extrabold text-slate-900">${e(__(req, 'contact_heading'))}</h1>
      <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">${e(__(req, 'contact_intro'))}</p>
      <div class="bg-white rounded-2xl p-5 border border-slate-200 space-y-3 text-xs">
        <p><strong class="text-slate-900">${e(__(req, 'contact_campus'))}:</strong> ${e(ur ? __(req, 'top_ticker_address') : siteSettings.hospital_address)}</p>
        <p><strong class="text-slate-900">${e(__(req, 'emergency'))}:</strong> <span class="text-red-600 font-bold" dir="ltr">${e(siteSettings.emergency_phone)}</span></p>
        <p><strong class="text-slate-900">${e(__(req, 'contact_whatsapp'))}:</strong> <span dir="ltr">${e(siteSettings.mobile_whatsapp)}</span></p>
        <p><strong class="text-slate-900">${e(__(req, 'contact_hours'))}:</strong> ${e(ur ? __(req, 'clinic_hours_ur') : siteSettings.clinic_hours)}</p>
      </div>
    </div>

    <div class="lg:col-span-7">
      <div class="bg-white rounded-3xl shadow-xl border border-slate-200 p-7 sm:p-9">
        <h2 class="text-xl font-bold text-slate-900 mb-4">${e(__(req, 'contact_send_title'))}</h2>

        ${
          successMsg
            ? `<div class="mb-5 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold">${e(successMsg)}</div>`
            : ''
        }
        ${
          errors.length > 0
            ? `<div class="mb-5 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs space-y-1">
                 ${errors.map((err) => `<p>• ${e(err)}</p>`).join('')}
               </div>`
            : ''
        }

        <form method="POST" action="/contact" class="space-y-4">
          ${csrfField(req)}
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">${e(__(req, 'reg_name'))}</label>
              <input type="text" dir="auto" name="sender_name" required value="${e(f.name)}" placeholder="${e(__(req, 'reg_name_ph'))}" class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-teal-500" />
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">${e(__(req, 'reg_email'))}</label>
              <input type="email" dir="ltr" name="sender_email" required value="${e(f.email)}" placeholder="${e(__(req, 'reg_email_ph'))}" class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-teal-500" />
            </div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">${e(__(req, 'reg_phone'))}</label>
              <input type="tel" dir="ltr" name="sender_phone" value="${e(f.phone)}" placeholder="${e(__(req, 'reg_phone_ph'))}" class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-teal-500" />
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">${e(__(req, 'contact_subject'))}</label>
              <input type="text" dir="auto" name="subject" required value="${e(f.subject)}" placeholder="${e(ur ? 'مثلاً: او پی ڈی اوقات یا ٹیسٹ فیس' : 'e.g. OPD schedule or lab fee')}" class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-teal-500" />
            </div>
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">${e(__(req, 'contact_message'))}</label>
            <textarea name="message" dir="auto" rows="4" required placeholder="${e(ur ? 'اپنا سوال یا پیغام یہاں تحریر کریں...' : 'Write your inquiry or message here...')}" class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-teal-500">${e(f.message)}</textarea>
          </div>
          <button type="submit" class="w-full py-3.5 bg-gradient-to-r from-teal-600 to-teal-800 text-white font-bold text-xs rounded-xl shadow-lg transition">
            ${e(__(req, 'contact_send_btn'))}
          </button>
        </form>
      </div>
    </div>
  </div>
</section>`;

  return renderPage(req, res, { pageTitle, siteSettings, bodyHtml });
}

router.get('/contact', (req, res) => renderContactView(req, res, {}));

router.post('/contact', async (req, res) => {
  if (!verifyCsrfToken(req)) {
    return res.status(403).send(e(__(req, 'err_csrf')));
  }
  const ur = isUrdu(req);
  const form = {
    name: String(req.body?.sender_name || '').trim(),
    email: String(req.body?.sender_email || '').trim(),
    phone: String(req.body?.sender_phone || '').trim(),
    subject: String(req.body?.subject || '').trim(),
    message: String(req.body?.message || '').trim(),
  };

  const errors = [];
  if (form.name.length < 2) errors.push(__(req, 'err_req_name'));
  if (!isValidEmail(form.email)) errors.push(__(req, 'err_req_email'));
  if (form.subject.length < 2) errors.push(ur ? 'براہِ کرم پیغام کا موضوع درج کریں۔' : 'Please enter a subject.');
  if (form.message.length < 5) {
    errors.push(ur ? 'براہِ کرم کم از کم 5 حروف کا پیغام تحریر کریں۔' : 'Please write a message (at least 5 characters).');
  }

  let successMsg = '';
  if (errors.length === 0) {
    await db.execute(
      `INSERT INTO contact_messages (sender_name, sender_email, sender_phone, subject, message, is_read)
       VALUES (?, ?, ?, ?, ?, 0)`,
      [form.name, form.email, form.phone || null, form.subject, form.message]
    );
    successMsg = __(req, 'msg_contact_saved');
    return renderContactView(req, res, { successMsg, form: {} });
  }

  return renderContactView(req, res, { errors, form });
});

module.exports = router;
