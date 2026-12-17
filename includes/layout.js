/**
 * Health and Care — Shared Multi-Page HTML5 Shell (Header & Footer)
 */

const { __, currentLang, isUrdu } = require('./i18n');
const { e, currentUser, consumeFlash, csrfField, dashboardUrlForRole } = require('./auth');

function renderHeader(req, { pageTitle, siteSettings }) {
  const authUser = currentUser(req);
  const flash = consumeFlash(req);
  const lang = currentLang(req);
  const isUr = isUrdu(req);
  const title = pageTitle || (isUr ? 'ہیلتھ اینڈ کیئر — کوٹ سلطان، ضلع لیہ' : 'Health and Care — Kot Sultan, District Layyah');

  const flashColors = flash
    ? flash.type === 'success'
      ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
      : flash.type === 'error'
        ? 'bg-rose-50 border-rose-200 text-rose-800'
        : 'bg-teal-50 border-teal-200 text-teal-800'
    : '';
  const flashIcon = flash
    ? flash.type === 'success'
      ? 'check-circle'
      : flash.type === 'error'
        ? 'alert-triangle'
        : 'info'
    : '';

  return `<!DOCTYPE html>
<html lang="${e(lang)}" dir="${isUr ? 'rtl' : 'ltr'}" data-ssr-multipage="1" class="scroll-smooth">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${e(title)}</title>
  <script src="/js/tailwind.min.js"></script>
  <script>
    tailwind.config = {
      theme: {
        extend: {
          fontFamily: {
            sans: ['var(--hc-font-sans)'],
          },
          colors: {
            teal: {
              50: '#f0fdfa', 100: '#ccfbf1', 200: '#99f6e4', 300: '#5eead4',
              400: '#2dd4bf', 500: '#14b8a6', 600: '#0d9488', 700: '#0f766e',
              800: '#115e59', 900: '#134e4a', 950: '#042f2e',
            },
            emerald: { 500: '#10b981', 600: '#059669', 700: '#047857' },
          },
          boxShadow: {
            'apex': '0 10px 30px -10px rgba(15, 23, 42, 0.06), 0 4px 6px -2px rgba(15, 23, 42, 0.02)',
            'apex-lg': '0 25px 50px -12px rgba(15, 23, 42, 0.12), 0 10px 20px -8px rgba(13, 148, 136, 0.08)',
          }
        }
      }
    };
  </script>
  <script>window.__hcSSRlang = ${JSON.stringify(lang)};</script>
  <script src="/js/lucide.min.js"></script>
  <link rel="stylesheet" href="/css/custom.css?v=20261216" />
</head>
<body class="${isUr ? 'lang-ur ' : ''}bg-slate-50 text-slate-800 font-sans antialiased selection:bg-teal-500 selection:text-white min-h-screen flex flex-col">

  <!-- Top Strip -->
  <div class="bg-slate-900 text-slate-200 text-xs py-2 px-4 border-b border-slate-800">
    <div class="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
      <div class="flex items-center gap-3">
        <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-950/80 text-emerald-400 font-semibold border border-emerald-800/50">
          <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span>${e(isUr ? __(req, 'top_ticker_status') : siteSettings.ticker_status)}</span>
        </span>
        <span class="hidden md:inline-flex items-center gap-1 text-slate-300">
          <i data-lucide="map-pin" class="w-3.5 h-3.5 text-teal-400"></i>
          <span>${e(isUr ? __(req, 'top_ticker_address') : siteSettings.hospital_address)}</span>
        </span>
      </div>
      <div class="flex items-center gap-4">
        <a href="tel:0606820122" class="flex items-center gap-1.5 text-red-400 hover:text-red-300 font-bold transition">
          <i data-lucide="phone-call" class="w-3.5 h-3.5"></i>
          <span>${e(__(req, 'emergency'))}: <span dir="ltr">${e(siteSettings.emergency_phone)}</span></span>
        </a>
        <span class="text-slate-700">|</span>
        ${
          authUser
            ? `<a href="${e(dashboardUrlForRole(authUser.role))}" class="text-emerald-300 hover:text-white flex items-center gap-1 font-semibold transition">
                 <i data-lucide="layout-dashboard" class="w-3.5 h-3.5"></i>
                 <span>${e(authUser.full_name)} (${e(__(req, `role_${authUser.role}`, authUser.role))})</span>
               </a>`
            : `<a href="/auth/login" class="text-slate-300 hover:text-white flex items-center gap-1 font-medium transition">
                 <i data-lucide="user" class="w-3.5 h-3.5"></i>
                 <span>${e(__(req, 'portal_login'))}</span>
               </a>`
        }
      </div>
    </div>
  </div>

  <!-- Sticky Glassmorphic Navbar -->
  <header class="sticky top-0 z-40 glass-nav py-3.5 px-4 sm:px-6 lg:px-8">
    <div class="max-w-7xl mx-auto flex items-center justify-between gap-4">
      <a href="/" class="flex items-center gap-3 group">
        <div class="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-700 via-teal-600 to-emerald-500 flex items-center justify-center text-white shadow-md shadow-teal-700/20">
          <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 2v20M2 12h20" />
            <circle cx="12" cy="12" r="9" stroke-width="1.6" opacity="0.4" />
          </svg>
        </div>
        <div>
          <div class="flex items-center gap-1.5">
            <span class="text-xl font-extrabold tracking-tight text-slate-900">${e(isUr ? __(req, 'brand_name') : siteSettings.hospital_name)}</span>
            <span class="px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-teal-100/70 text-teal-800 rounded">${e(__(req, 'brand_hospital'))}</span>
          </div>
          <p class="text-[10px] font-semibold text-slate-500 tracking-wider uppercase">${e(isUr ? __(req, 'brand_sub') : siteSettings.hospital_tagline)}</p>
        </div>
      </a>

      <nav class="hidden lg:flex items-center gap-6 text-sm font-semibold text-slate-600">
        <a href="/" class="hover:text-teal-700 transition">${e(__(req, 'nav_home'))}</a>
        <a href="/services" class="hover:text-teal-700 transition">${e(__(req, 'nav_services'))}</a>
        <a href="/doctors" class="hover:text-teal-700 transition">${e(__(req, 'nav_doctors'))}</a>
        <a href="/about" class="hover:text-teal-700 transition">${e(__(req, 'nav_about'))}</a>
        <a href="/contact" class="hover:text-teal-700 transition">${e(__(req, 'nav_contact'))}</a>
        <a href="/appointments" class="hover:text-teal-700 transition">${e(__(req, 'nav_book'))}</a>
      </nav>

      <div class="flex items-center gap-2.5">
        <div class="relative inline-block text-left">
          <button
            id="lang-toggle-btn"
            type="button"
            class="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white hover:bg-teal-50 text-slate-700 hover:text-teal-800 font-bold text-xs border border-slate-200 shadow-sm transition"
            aria-haspopup="true"
            aria-expanded="false"
          >
            <i data-lucide="globe" class="w-3.5 h-3.5 text-teal-600"></i>
            <span id="lang-btn-text">${e(__(req, 'lang_btn'))}</span>
            <i data-lucide="chevron-down" id="lang-chevron" class="w-3.5 h-3.5 text-slate-400 transition-transform duration-200"></i>
          </button>
          <div
            id="lang-dropdown-menu"
            class="hidden absolute ${isUr ? 'left-0 origin-top-left' : 'right-0 origin-top-right'} mt-2 w-44 rounded-xl bg-white shadow-xl border border-slate-100 p-1.5 z-50"
          >
            <button
              type="button"
              onclick="setLanguage('en', true)"
              class="w-full flex items-center justify-between px-3 py-2 text-xs font-bold rounded-lg text-slate-700 hover:bg-teal-50 hover:text-teal-800 transition"
            >
              <span class="flex items-center gap-2"><span>🇬🇧</span><span>English</span></span>
              <span class="lang-check-en text-teal-600 font-bold ${isUr ? 'hidden' : ''}">✓</span>
            </button>
            <button
              type="button"
              onclick="setLanguage('ur', true)"
              class="w-full flex items-center justify-between px-3 py-2 text-xs font-bold rounded-lg text-slate-700 hover:bg-teal-50 hover:text-teal-800 transition"
            >
              <span class="flex items-center gap-2"><span>🇵🇰</span><span class="font-nastaleeq font-bold text-sm">اردو (نستعلیق)</span></span>
              <span class="lang-check-ur text-teal-600 font-bold ${isUr ? '' : 'hidden'}">✓</span>
            </button>
          </div>
        </div>

        ${
          authUser
            ? `<a href="${e(dashboardUrlForRole(authUser.role))}" class="px-3.5 py-2 rounded-xl bg-teal-50 text-teal-800 border border-teal-200 text-xs font-bold hover:bg-teal-100 transition flex items-center gap-1.5">
                 <i data-lucide="layout-dashboard" class="w-4 h-4"></i>
                 <span>${e(__(req, 'nav_dashboard'))}</span>
               </a>
               <form method="POST" action="/auth/logout" class="inline">
                 ${csrfField(req)}
                 <button type="submit" class="px-3 py-2 rounded-xl bg-slate-100 hover:bg-rose-50 hover:text-rose-700 text-slate-700 text-xs font-bold transition flex items-center gap-1.5 border border-slate-200">
                   <i data-lucide="log-out" class="w-4 h-4"></i>
                   <span class="hidden sm:inline">${e(__(req, 'nav_logout'))}</span>
                 </button>
               </form>`
            : `<a href="/auth/login" class="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-xs font-bold transition">
                 ${e(__(req, 'nav_signin'))}
               </a>
               <a href="/auth/register" class="hidden sm:inline-flex px-3.5 py-2 rounded-xl bg-gradient-to-r from-teal-600 to-teal-800 text-white text-xs font-bold shadow-md hover:shadow-lg transition">
                 ${e(__(req, 'nav_register'))}
               </a>`
        }
      </div>
    </div>
  </header>

  ${
    flash
      ? `<div class="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 mt-4">
           <div class="p-4 rounded-2xl border flex items-center justify-between gap-3 text-xs font-semibold ${flashColors}">
             <div class="flex items-center gap-2.5">
               <i data-lucide="${flashIcon}" class="w-4 h-4 flex-shrink-0"></i>
               <span>${e(flash.message)}</span>
             </div>
             <button onclick="this.parentElement.parentElement.remove()" class="opacity-60 hover:opacity-100">
               <i data-lucide="x" class="w-4 h-4"></i>
             </button>
           </div>
         </div>`
      : ''
  }

  <main class="flex-1">`;
}

function renderFooter(req, { siteSettings }) {
  const isUr = isUrdu(req);
  const year = new Date().getFullYear();

  return `
  </main>

  <footer class="bg-slate-950 text-slate-400 text-xs pt-12 pb-8 border-t border-slate-800 mt-16">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-slate-800">
        <div>
          <div class="flex items-center gap-2.5 mb-3">
            <div class="w-9 h-9 rounded-xl bg-gradient-to-tr from-teal-600 to-emerald-500 flex items-center justify-center text-white font-bold">+</div>
            <div>
              <span class="text-base font-extrabold text-white block">${e(isUr ? __(req, 'brand_name') : siteSettings.hospital_name)}</span>
              <span class="text-[10px] text-slate-400 uppercase tracking-wider">${e(isUr ? __(req, 'brand_sub') : siteSettings.hospital_tagline)}</span>
            </div>
          </div>
          <p class="leading-relaxed text-slate-400">${e(__(req, 'footer_about'))}</p>
        </div>

        <div>
          <h4 class="text-white font-bold uppercase tracking-wider mb-3">${e(__(req, 'quick_links'))}</h4>
          <ul class="space-y-2">
            <li><a href="/" class="hover:text-teal-400 transition">${e(__(req, 'home_landing'))}</a></li>
            <li><a href="/doctors" class="hover:text-teal-400 transition">${e(__(req, 'specialist_doctors'))}</a></li>
            <li><a href="/appointments" class="hover:text-teal-400 transition">${e(__(req, 'nav_book'))}</a></li>
            <li><a href="/contact" class="hover:text-teal-400 transition">${e(__(req, 'contact_inquiries'))}</a></li>
          </ul>
        </div>

        <div>
          <h4 class="text-white font-bold uppercase tracking-wider mb-3">${e(__(req, 'emergency_hours'))}</h4>
          <p class="text-slate-300 font-semibold">${e(isUr ? __(req, 'top_ticker_address') : siteSettings.hospital_address)}</p>
          <p class="text-red-400 font-bold mt-2">${e(__(req, 'hotline_247'))}: <span dir="ltr">${e(siteSettings.emergency_phone)}</span></p>
          <p class="text-slate-400 mt-1">${e(isUr ? __(req, 'clinic_hours_ur') : siteSettings.clinic_hours)}</p>
        </div>
      </div>
      <div class="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px]">
        <p>&copy; ${year} ${e(__(req, 'footer_copy'))}</p>
        <p>${e(__(req, 'footer_sys'))}</p>
      </div>
    </div>
  </footer>

  <script src="/js/translations.js?v=20261216"></script>
  <script>
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
    if (typeof window.initializeLanguageSwitcher === 'function') {
      window.initializeLanguageSwitcher();
    }
  </script>
</body>
</html>`;
}

function renderPage(req, res, { pageTitle, siteSettings, bodyHtml }) {
  return res.send(renderHeader(req, { pageTitle, siteSettings }) + bodyHtml + renderFooter(req, { siteSettings }));
}

module.exports = {
  renderHeader,
  renderFooter,
  renderPage,
};
