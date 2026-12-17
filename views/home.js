/**
 * Health and Care — Landing Page Dynamic HTML Renderer (replaces index.php & legacy index.html)
 */

const fs = require('fs');
const path = require('path');
const db = require('../config/database');
const { __, currentLang, isUrdu } = require('../includes/i18n');
const {
  e,
  csrfToken,
  csrfField,
  currentUser,
  dashboardUrlForRole,
  getSiteSettings,
} = require('../includes/auth');
const { mapDoctorRow, mapFeedbackRow } = require('../routes/api');

const HOME_TEMPLATE_PATH = path.join(__dirname, 'home.template.html');
const homeTemplate = fs.readFileSync(HOME_TEMPLATE_PATH, 'utf8');

function safeScriptJson(value) {
  return JSON.stringify(value)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026');
}

async function renderHomeHtml(req) {
  const [siteSettings, docRows, fbRows] = await Promise.all([
    getSiteSettings(),
    db.queryAll('SELECT * FROM doctors WHERE is_available = 1 ORDER BY id ASC'),
    db.queryAll('SELECT * FROM feedback WHERE is_approved = 1 ORDER BY id DESC'),
  ]);

  const doctorsJson = docRows.map(mapDoctorRow);
  const feedbackJson = fbRows.map(mapFeedbackRow);
  const authUser = currentUser(req);
  const lang = currentLang(req);
  const ur = isUrdu(req);
  const csrf = csrfToken(req);

  const topAuthLink = authUser
    ? `<a href="${e(dashboardUrlForRole(authUser.role))}" class="text-emerald-300 hover:text-white flex items-center gap-1 font-semibold transition">
         <i data-lucide="layout-dashboard" class="w-3.5 h-3.5"></i>
         <span>${e(authUser.full_name)} (${e(__(req, `role_${authUser.role}`, authUser.role))})</span>
       </a>`
    : `<button class="open-portal-btn text-slate-300 hover:text-white flex items-center gap-1 font-medium transition">
         <i data-lucide="user" class="w-3.5 h-3.5"></i>
         <span data-i18n="top_ticker_portal">Patient Portal</span>
       </button>`;

  const navAuthGroup = authUser
    ? `<div id="nav-auth-group" class="hidden sm:inline-flex items-center p-1 bg-teal-50 border border-teal-200 rounded-xl shadow-sm gap-1">
         <a href="${e(dashboardUrlForRole(authUser.role))}" class="px-3 py-1.5 rounded-lg text-xs font-bold bg-white text-teal-800 shadow-sm transition flex items-center gap-1.5">
           <i data-lucide="layout-dashboard" class="w-3.5 h-3.5 text-teal-600"></i>
           <span data-i18n="nav_dashboard">${e(__(req, 'nav_dashboard'))}</span>
         </a>
         <form method="POST" action="/auth/logout" class="inline">
           ${csrfField(req)}
           <button type="submit" class="px-2.5 py-1.5 rounded-lg text-xs font-bold text-slate-600 hover:text-rose-700 hover:bg-rose-50 transition flex items-center gap-1">
             <i data-lucide="log-out" class="w-3.5 h-3.5"></i>
             <span data-i18n="nav_logout">${e(__(req, 'nav_logout'))}</span>
           </button>
         </form>
       </div>`
    : `<div id="nav-auth-group" class="hidden sm:inline-flex items-center p-1 bg-slate-100/90 border border-slate-200/80 rounded-xl shadow-sm">
         <button
           type="button"
           onclick="openPortalModal('login')"
           class="px-3 py-1.5 rounded-lg text-xs font-bold text-slate-700 hover:text-teal-800 hover:bg-white transition flex items-center gap-1.5"
         >
           <i data-lucide="log-in" class="w-3.5 h-3.5 text-teal-600"></i>
           <span data-i18n="btn_signin">Sign In</span>
         </button>
         <button
           type="button"
           onclick="openPortalModal('register')"
           class="px-3 py-1.5 rounded-lg text-xs font-bold bg-white text-teal-800 hover:bg-teal-50 border border-teal-200/70 shadow-sm transition flex items-center gap-1.5"
         >
           <i data-lucide="user-plus" class="w-3.5 h-3.5 text-emerald-600"></i>
           <span data-i18n="btn_register">Create Account</span>
         </button>
       </div>`;

  const replacements = {
    '{{HTML_LANG}}': e(lang),
    '{{HTML_DIR}}': ur ? 'rtl' : 'ltr',
    '{{CSRF_TOKEN}}': e(csrf),
    '{{BODY_LANG_CLASS}}': ur ? 'lang-ur ' : '',
    '{{TICKER_STATUS}}': e(ur ? __(req, 'top_ticker_status') : siteSettings.ticker_status),
    '{{TICKER_ADDRESS}}': e(ur ? __(req, 'top_ticker_address') : siteSettings.hospital_address),
    '{{TICKER_EMERGENCY}}': e(
      ur ? __(req, 'top_ticker_emergency') : `Emergency Hotline: ${siteSettings.emergency_phone}`
    ),
    '{{TOP_AUTH_LINK}}': topAuthLink,
    '{{NAV_AUTH_GROUP}}': navAuthGroup,
    '{{HERO_TITLE_1}}': e(ur ? __(req, 'hero_title_1') : siteSettings.hero_title_1),
    '{{HERO_TITLE_2}}': e(ur ? __(req, 'hero_title_2') : siteSettings.hero_title_2),
    '{{HERO_DESC}}': e(ur ? __(req, 'hero_subtitle') : siteSettings.hero_description),
    '{{CSRF_TOKEN_JSON}}': safeScriptJson(csrf),
    '{{DOCTORS_JSON}}': safeScriptJson(doctorsJson),
    '{{FEEDBACK_JSON}}': safeScriptJson(feedbackJson),
  };

  let out = homeTemplate;
  for (const [token, val] of Object.entries(replacements)) {
    out = out.split(token).join(val);
  }
  return out;
}

module.exports = { renderHomeHtml };
