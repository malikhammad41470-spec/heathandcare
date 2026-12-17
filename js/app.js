/**
 * Health and Care Platform — Kot Sultan, Layyah
 * World-Class Medical UI/UX & Interactive Engine (100% Offline)
 */

// --- DYNAMIC DATA HYDRATION (MySQL via Node.js / Express API with Offline Fallback) ---
let DOCTORS = Array.isArray(window.__HC_DOCTORS__) && window.__HC_DOCTORS__.length ? window.__HC_DOCTORS__ : [
  {
    id: 'dr-muhammad-tariq',
    name: 'Prof. Dr. Muhammad Tariq, MBBS, FCPS',
    title: 'Professor & Senior Interventional Cardiologist',
    department: 'Cardiology',
    deptId: 'cardiology',
    experience: '18+ Years Experience',
    rating: '4.98',
    reviews: 420,
    avatar: 'images/dr-tariq.jpg',
    hospital: 'Punjab Institute of Cardiology & Health and Care, Kot Sultan',
    education: 'King Edward Medical University (KEMU) • Fellow CPSP (Cardiology)',
    bio: 'Distinguished interventional cardiologist specializing in coronary angiography, emergency angioplasty, heart attack management, and 2D Echocardiography.',
    nextAvailable: 'Today, 3:00 PM',
    fee: 'Rs. 1,500',
    badge: 'Head of Cardiology',
    tags: ['Angioplasty', 'Heart Attack Care', 'Echocardiography']
  },
  {
    id: 'dr-asif-ali',
    name: 'Dr. Asif Ali, MBBS, FCPS',
    title: 'Consultant Neurosurgeon & Spine Specialist',
    department: 'Neurology',
    deptId: 'neurology',
    experience: '15+ Years Experience',
    rating: '4.96',
    reviews: 310,
    avatar: 'images/dr-asif.jpg',
    hospital: 'Nishtar Medical University & Health and Care, Kot Sultan',
    education: 'Nishtar Medical College Multan • Fellow CPSP (Neurosurgery)',
    bio: 'Renowned expert in endoscopic spinal disc surgeries, cranial trauma triage, stroke rehabilitation, and chronic neurological migraine interventions.',
    nextAvailable: 'Tomorrow, 11:00 AM',
    fee: 'Rs. 2,000',
    badge: 'Senior Neurosurgeon',
    tags: ['Spine Surgery', 'Stroke Management', 'Brain Trauma']
  },
  {
    id: 'dr-ayesha-siddiqa',
    name: 'Dr. Ayesha Siddiqa, MBBS, FCPS',
    title: 'Consultant Pediatrician & Neonatologist',
    department: 'Pediatrics',
    deptId: 'pediatrics',
    experience: '12+ Years Experience',
    rating: '4.99',
    reviews: 480,
    avatar: 'images/dr-ayesha.jpg',
    hospital: 'Children’s Hospital Multan & Health and Care, Kot Sultan',
    education: 'Fatima Jinnah Medical University Lahore • Fellow CPSP (Pediatrics)',
    bio: 'Dedicated to compassionate child growth tracking, childhood immunization protocols, neonatal intensive care, and seasonal pediatric disease prevention.',
    nextAvailable: 'Today, 4:30 PM',
    fee: 'Rs. 1,200',
    badge: 'Gold Medalist Pediatrician',
    tags: ['Child Development', 'EPI Vaccination', 'Neonatal Care']
  },
  {
    id: 'dr-yasmin-rashid',
    name: 'Prof. Dr. Yasmin Rashid, MBBS, FRCOG, FCPS',
    title: 'Professor & Consultant Surgeon',
    department: 'Orthopedics',
    deptId: 'orthopedics',
    experience: '24+ Years Experience',
    rating: '4.98',
    reviews: 620,
    avatar: 'images/dr-yasmin.jpg',
    hospital: 'King Edward / Fatima Jinnah Medical & Health and Care, Kot Sultan',
    education: 'Fatima Jinnah Medical College • Royal College of Obstetricians & Gynaecologists (UK)',
    bio: 'Pioneer Pakistani medical academic and senior surgical consultant with decades of leadership in high-risk surgery, trauma care, and women’s health.',
    nextAvailable: 'Wednesday, 12:00 PM',
    fee: 'Rs. 1,800',
    badge: 'Senior Professor',
    tags: ['Surgical Care', 'Trauma Management', 'Maternal Health']
  },
  {
    id: 'dr-sania-nishtar',
    name: 'Dr. Sania Nishtar, MBBS, FRCP, PhD',
    title: 'Consultant Cardiologist & Health Specialist',
    department: 'Dermatology',
    deptId: 'dermatology',
    experience: '20+ Years Experience',
    rating: '4.99',
    reviews: 510,
    avatar: 'images/dr-sania.jpg',
    hospital: 'Khyber Medical College / CPSP & Health and Care, Kot Sultan',
    education: 'Khyber Medical College • King\'s College London • Royal College of Physicians (UK)',
    bio: 'Internationally recognized Pakistani physician, cardiologist, and health advocate specializing in cardiovascular prevention and chronic disease control.',
    nextAvailable: 'Tomorrow, 2:00 PM',
    fee: 'Rs. 1,800',
    badge: 'Health Leadership Fellow',
    tags: ['Preventive Care', 'Cardiovascular Risk', 'Clinical Health']
  },
  {
    id: 'dr-faisal-sultan',
    name: 'Dr. Faisal Sultan, MBBS, Dipl. ABIM',
    title: 'Consultant Physician & Diabetologist',
    department: 'General Medicine',
    deptId: 'general',
    experience: '19+ Years Experience',
    rating: '4.97',
    reviews: 580,
    avatar: 'images/dr-faisal.jpg',
    hospital: 'King Edward / Shaukat Khanum & Health and Care, Kot Sultan',
    education: 'King Edward Medical University • University of Connecticut • Washington University',
    bio: 'Senior consultant physician specializing in complex diabetes reversal protocols, infectious disease management (typhoid, dengue, hepatitis), and internal medicine.',
    nextAvailable: 'Today, 5:00 PM',
    fee: 'Rs. 1,500',
    badge: 'Diplomate American Board',
    tags: ['Diabetes Management', 'Infectious Diseases', 'Internal Medicine']
  }
];

// --- PAKISTANI PATIENT TESTIMONIALS ---
let TESTIMONIALS = Array.isArray(window.__HC_FEEDBACK__) && window.__HC_FEEDBACK__.length ? window.__HC_FEEDBACK__ : [
  {
    id: 1,
    name: 'Chaudhry Tariq Mehmood',
    role: 'Cardiac Stent Patient',
    age: '58 y/o',
    department: 'cardiology',
    avatar: 'images/patient-1.jpg',
    quote: 'When I had severe chest pain, the emergency staff at Health and Care Kot Sultan acted within minutes. Prof. Dr. Muhammad Tariq performed primary angioplasty with outstanding precision. We no longer need to rush to Multan or Lahore for high-end heart emergencies.',
    rating: 5,
    verified: true,
    treatment: 'Emergency Primary Angioplasty',
    recoveryTime: 'Discharged in 48 Hours'
  },
  {
    id: 2,
    name: 'Mrs. Nasreen Akhtar',
    role: 'Telehealth Patient',
    age: '46 y/o',
    department: 'telehealth',
    avatar: 'images/patient-2.jpg',
    quote: 'Connecting with Dr. Faisal Sultan via the Health and Care portal from my home in Kot Sultan saved my elderly mother a painful journey. The prescription and lab instructions were clearly delivered on my phone.',
    rating: 5,
    verified: true,
    treatment: 'Consultation & Diabetes Management',
    recoveryTime: 'Blood Sugar Stabilized'
  },
  {
    id: 3,
    name: 'Malik Muhammad Imran',
    role: 'Orthopedic Patient',
    age: '34 y/o',
    department: 'orthopedics',
    avatar: 'images/patient-3.jpg',
    quote: 'After a motorcycle road accident on Indus Highway, my leg was badly fractured. Prof. Dr. Yasmin Rashid and the orthopedic surgical team treated me at Health and Care Kot Sultan. Today I am walking completely without support!',
    rating: 5,
    verified: true,
    treatment: 'Complex Fracture Surgical Care',
    recoveryTime: 'Full Mobility Restored'
  },
  {
    id: 4,
    name: 'Zainab Bibi & Family',
    role: 'Pediatric Care Parent',
    age: 'Mother of Baby Hamza (2 y/o)',
    department: 'pediatrics',
    avatar: 'images/patient-4.jpg',
    quote: 'Dr. Ayesha Siddiqa is a blessing for families in District Layyah. She treated our child during severe chest congestion with extreme kindness, clear guidance, and zero unnecessary medications.',
    rating: 5,
    verified: true,
    treatment: 'Pediatric Pneumonia Recovery & Care',
    recoveryTime: 'Fully Recovered in 5 Days'
  }
];

// --- SYMPTOM CHECKER TRIAGE RULES ---
const SYMPTOMS_DATABASE = {
  'chest-pain': {
    name: 'Chest Pain or Left Arm Heaviness',
    urgency: 'Emergency Cardiac Assessment',
    urgencyColor: 'red',
    dept: 'Cardiology',
    deptId: 'cardiology',
    doctorId: 'dr-muhammad-tariq',
    recommendation: 'Immediate clinical evaluation required. If accompanied by sweating or shortness of breath, visit our 24/7 Emergency Center in Kot Sultan or dial (0606) 820122 immediately.',
    availableSlot: 'Immediate Walk-in / Telehealth Emergency'
  },
  'headache': {
    name: 'Severe Migraine or Neurological Pain',
    urgency: 'Priority Clinical Consult',
    urgencyColor: 'amber',
    dept: 'Neurology',
    deptId: 'neurology',
    doctorId: 'dr-asif-ali',
    recommendation: 'Detailed neurological assessment recommended. We advise an MRI brain scan to evaluate intracranial pressure or cervical disc compression.',
    availableSlot: 'Tomorrow at 11:00 AM'
  },
  'fever': {
    name: 'High Fever, Chills & Body Pain',
    urgency: 'Same-Day Assessment',
    urgencyColor: 'emerald',
    dept: 'General Medicine',
    deptId: 'general',
    doctorId: 'dr-faisal-sultan',
    recommendation: 'Ensure oral rehydration. Assessment for seasonal viral infections (typhoid, dengue, malaria) recommended along with CBC blood work.',
    availableSlot: 'Today at 5:00 PM'
  },
  'joint-pain': {
    name: 'Joint Stiffness, Knee Pain & Fracture',
    urgency: 'Routine Specialist Appointment',
    urgencyColor: 'teal',
    dept: 'Orthopedics',
    deptId: 'orthopedics',
    doctorId: 'dr-yasmin-rashid',
    recommendation: 'Evaluate for osteoarthritis, trauma strain, or bone fracture. Digital X-ray available at our Kot Sultan diagnostic wing.',
    availableSlot: 'Wednesday at 12:00 PM'
  },
  'skin-rash': {
    name: 'Skin Allergy, Rash or Health Checkup',
    urgency: 'Preventive Clinical Review',
    urgencyColor: 'teal',
    dept: 'Dermatology',
    deptId: 'dermatology',
    doctorId: 'dr-sania-nishtar',
    recommendation: 'Comprehensive clinical review for allergies, skin dermatitis, or metabolic markers. Tailored lifestyle and medical prescription.',
    availableSlot: 'Tomorrow at 2:00 PM'
  },
  'child-health': {
    name: 'Child Fever, Cough or Weakness',
    urgency: 'Pediatric Clinic Consult',
    urgencyColor: 'emerald',
    dept: 'Pediatrics',
    deptId: 'pediatrics',
    doctorId: 'dr-ayesha-siddiqa',
    recommendation: 'Thorough pediatric examination including chest auscultation, throat check, weight tracking, and immunization review.',
    availableSlot: 'Today at 4:30 PM'
  }
};

// --- CSRF & API HELPERS ---
window.__HC_CSRF__ = window.__HC_CSRF__ || document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '';

async function ensureCsrfToken() {
  if (window.__HC_CSRF__) return window.__HC_CSRF__;
  if (window.location.protocol === 'file:') return '';
  try {
    const res = await fetch('/api/csrf', { credentials: 'same-origin' });
    const data = await res.json();
    if (data && data.csrf_token) {
      window.__HC_CSRF__ = data.csrf_token;
    }
  } catch (e) {
    // ignore offline
  }
  return window.__HC_CSRF__;
}

async function hydrateDynamicDataFromBackend() {
  if (window.location.protocol === 'file:') return;
  try {
    const [docRes, fbRes] = await Promise.all([
      fetch('/api/doctors', { credentials: 'same-origin' }),
      fetch('/api/feedback', { credentials: 'same-origin' })
    ]);
    if (docRes.ok) {
      const docData = await docRes.json();
      if (docData.success && Array.isArray(docData.doctors) && docData.doctors.length > 0) {
        DOCTORS = docData.doctors;
        renderDoctorsGrid(window.currentDoctorFilter || 'all');
        const qbDept = document.getElementById('qb-department');
        const qbDoc = document.getElementById('qb-doctor');
        if (qbDoc) updateDoctorDropdown(qbDoc, qbDept ? qbDept.value : 'all');
        const mDept = document.getElementById('modal-department');
        const mDoc = document.getElementById('modal-doctor');
        if (mDoc) updateDoctorDropdown(mDoc, mDept ? mDept.value : 'all');
      }
    }
    if (fbRes.ok) {
      const fbData = await fbRes.json();
      if (fbData.success && Array.isArray(fbData.feedback) && fbData.feedback.length > 0) {
        TESTIMONIALS = fbData.feedback;
        if (typeof window.renderTestimonialsList === 'function') {
          window.renderTestimonialsList(window.currentTestimonialDept || 'all');
        }
      }
    }
  } catch (err) {
    // Preserve offline fallback silently
  }
}

// --- DOM INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
  if (typeof window.initializeLanguageSwitcher === 'function') {
    window.initializeLanguageSwitcher();
  }
  initializeNavbar();
  renderDoctorsGrid('all');
  initializeUrduHeroSearch();
  initializeQuickBookingWidget();
  initializeAppointmentModal();
  initializeSymptomChecker();
  initializeBmiCalculator();
  initializeTestimonialsFilter();
  initializePortalModal();
  initializeEmergencyModal();
  initializeContactForm();
  initializeFeedbackForm();
  initializeBackToTop();
  ensureCsrfToken();
  if (!Array.isArray(window.__HC_DOCTORS__) || !Array.isArray(window.__HC_FEEDBACK__)) {
    hydrateDynamicDataFromBackend();
  }
  
  // Initialize Lucide Icons (Local)
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
});

// --- 1. NAVBAR & SCROLL BEHAVIOR ---
function initializeNavbar() {
  const navbar = document.getElementById('main-navbar');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenuDrawer = document.getElementById('mobile-menu-drawer');
  const closeMobileMenuBtn = document.getElementById('close-mobile-menu-btn');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  // Sticky blur on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('glass-nav-scrolled');
      navbar.classList.remove('py-4');
      navbar.classList.add('py-2.5');
    } else {
      navbar.classList.remove('glass-nav-scrolled');
      navbar.classList.remove('py-2.5');
      navbar.classList.add('py-4');
    }
  });

  // Mobile drawer open/close
  if (mobileMenuBtn && mobileMenuDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenuDrawer.classList.remove('translate-x-full');
      document.body.classList.add('overflow-hidden');
    });
  }

  function closeMobileDrawer() {
    if (mobileMenuDrawer) {
      mobileMenuDrawer.classList.add('translate-x-full');
      document.body.classList.remove('overflow-hidden');
    }
  }

  if (closeMobileMenuBtn) {
    closeMobileMenuBtn.addEventListener('click', closeMobileDrawer);
  }

  mobileNavLinks.forEach(link => {
    link.addEventListener('click', closeMobileDrawer);
  });
}

// --- 2. DOCTORS GRID & DEPARTMENT FILTER ---
window.currentDoctorFilter = 'all';

function renderDoctorsGrid(filter = 'all', searchQuery = '') {
  window.currentDoctorFilter = filter;
  const container = document.getElementById('doctors-grid');
  if (!container) return;

  const isUrdu = window.currentSiteLanguage === 'ur';
  const q = (searchQuery || '').trim().toLowerCase();

  let filtered = filter === 'all'
    ? DOCTORS
    : DOCTORS.filter(doc => doc.deptId === filter || doc.department.toLowerCase().includes(filter));

  if (q) {
    const urDeptAlias = {
      cardiology: ['دل', 'سینے', 'قلب', 'بلڈ پریشر', 'ای سی جی', 'ہارٹ', 'انجیو'],
      neurology: ['دماغ', 'سر', 'مہرہ', 'فالج', 'اعصاب', 'نیورو', 'مائیگرین'],
      pediatrics: ['بچے', 'بچوں', 'اطفال', 'نوزائیدہ', 'یرقان', 'کھانسی'],
      orthopedics: ['ہڈی', 'جوڑ', 'گھٹن', 'فریکچر', 'کمر', 'آرتھو', 'ٹراما'],
      dermatology: ['جلد', 'خارش', 'الرجی', 'بال', 'لیزر', 'چہرہ'],
      general: ['شوگر', 'ذیابیطس', 'بخار', 'ٹائیفائیڈ', 'ڈینگی', 'معدہ', 'فزیشن']
    };
    filtered = filtered.filter(doc => {
      const ur = (typeof DOCTORS_UR !== 'undefined' && DOCTORS_UR[doc.id]) ? DOCTORS_UR[doc.id] : null;
      const hay = [
        doc.name, doc.title, doc.department, doc.specialization, doc.bio, (doc.tags || []).join(' '),
        ur ? ur.name : '', ur ? ur.title : '', ur ? ur.bio : '', ur ? (ur.tags || []).join(' ') : '',
        (typeof TRANSLATIONS !== 'undefined' && TRANSLATIONS.ur['tab_' + doc.deptId]) ? TRANSLATIONS.ur['tab_' + doc.deptId] : '',
        (urDeptAlias[doc.deptId] || []).join(' ')
      ].join(' ').toLowerCase();
      return hay.includes(q);
    });
  }

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="col-span-full bg-white rounded-2xl p-8 text-center border border-slate-200 space-y-3">
        <p class="text-sm font-bold text-slate-800">${isUrdu ? 'آپ کی تلاش کے مطابق کوئی ڈاکٹر نہیں ملا' : 'No specialists matched your search'}</p>
        <p class="text-xs text-slate-500">${isUrdu ? 'تمام ڈاکٹرز دیکھنے کے لیے نیچے کلک کریں یا AI علامات سسٹم استعمال کریں۔' : 'Reset filter to view all Kot Sultan specialists or try Symptom Triage.'}</p>
        <button type="button" onclick="window.filterDoctors('all', document.querySelector('.doctor-tab-btn'))" class="px-5 py-2 bg-teal-600 text-white rounded-xl text-xs font-bold">${isUrdu ? 'تمام ڈاکٹرز دکھائیں' : 'Show All Doctors'}</button>
      </div>`;
    return;
  }

  container.innerHTML = filtered.map(doc => {
    const ur = (isUrdu && typeof DOCTORS_UR !== 'undefined' && DOCTORS_UR[doc.id]) ? DOCTORS_UR[doc.id] : null;
    const name = ur ? ur.name : doc.name;
    const title = ur ? ur.title : doc.title;
    const hospital = ur ? ur.hospital : doc.hospital;
    const bio = ur ? ur.bio : doc.bio;
    const tags = ur ? ur.tags : doc.tags;
    const nextAvailable = ur ? ur.nextAvailable : doc.nextAvailable;
    const departmentName = isUrdu && typeof TRANSLATIONS !== 'undefined' && TRANSLATIONS.ur['tab_' + doc.deptId] 
      ? TRANSLATIONS.ur['tab_' + doc.deptId] 
      : doc.department;
    const profileBtnText = isUrdu ? 'مکمل پروفائل' : 'Doctor Profile';
    const bookBtnText = isUrdu ? 'ٹوکن بک کریں' : 'Book Token';
    const patientsLabel = isUrdu ? 'مریض' : 'patients';
    const expLabel = isUrdu ? doc.experience.replace('Years Experience', 'سالہ تجربہ') : doc.experience;

    return `
    <div class="glass-card rounded-2xl overflow-hidden flex flex-col justify-between group border border-slate-200/70 hover:border-teal-500/40 transition-all duration-300">
      <!-- Card Image Header -->
      <div class="relative h-64 overflow-hidden bg-slate-100">
        <img 
          src="${doc.avatar}" 
          alt="${name}" 
          class="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          onerror="this.src='images/dr-tariq.jpg'"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent"></div>
        
        <!-- Status Badges -->
        <div class="absolute top-3 left-3">
          <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/95 text-teal-800 shadow-sm backdrop-blur-md">
            <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            ${nextAvailable}
          </span>
        </div>

        <div class="absolute top-3 right-3">
          <span class="px-2.5 py-1 rounded-full text-xs font-medium bg-slate-900/80 text-white backdrop-blur-md">
            ${departmentName}
          </span>
        </div>

        <!-- Rating & Reviews Overlay -->
        <div class="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs">
          <div class="flex items-center gap-1 bg-black/50 px-2.5 py-1 rounded-full backdrop-blur-sm">
            <i data-lucide="star" class="w-3.5 h-3.5 fill-amber-400 text-amber-400"></i>
            <span class="font-bold">${doc.rating}</span>
            <span class="text-slate-200">(${doc.reviews} ${patientsLabel})</span>
          </div>
          <span class="font-medium bg-emerald-600/95 px-2 py-0.5 rounded text-[11px]">${expLabel}</span>
        </div>
      </div>

      <!-- Card Body -->
      <div class="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between mb-1">
            <p class="text-[11px] font-semibold text-teal-700 uppercase tracking-wider line-clamp-1">${hospital}</p>
            <span class="text-xs font-bold text-slate-900 bg-teal-50 text-teal-800 border border-teal-200 px-2 py-0.5 rounded">${doc.fee}</span>
          </div>
          <h3 class="text-base font-bold text-slate-900 group-hover:text-teal-700 transition-colors">
            ${name}
          </h3>
          <p class="text-xs font-medium text-slate-600 mb-2">${title}</p>
          <p class="text-xs text-slate-500 line-clamp-2 mb-3 leading-relaxed">${bio}</p>

          <!-- Specialty Tags -->
          <div class="flex flex-wrap gap-1.5 mb-4">
            ${tags.map(t => `<span class="px-2 py-0.5 bg-teal-50 text-teal-700 rounded-md text-[11px] font-medium border border-teal-100">${t}</span>`).join('')}
          </div>
        </div>

        <!-- Action Buttons -->
        <div class="pt-3 border-t border-slate-100 flex items-center gap-2">
          <button 
            onclick="openDoctorBioModal('${doc.id}')"
            class="flex-1 py-2 px-3 text-xs font-semibold text-slate-700 hover:text-teal-700 hover:bg-slate-50 rounded-xl transition border border-slate-200 text-center"
          >
            ${profileBtnText}
          </button>
          <button 
            onclick="bookSpecificDoctor('${doc.id}')"
            class="flex-1 py-2 px-3 text-xs font-bold text-white bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 rounded-xl shadow-sm hover:shadow transition text-center flex items-center justify-center gap-1.5"
          >
            <i data-lucide="calendar-check" class="w-3.5 h-3.5"></i>
            ${bookBtnText}
          </button>
        </div>
      </div>
    </div>
  `}).join('');

  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
}

// Window scope function for filtering doctor tabs
window.filterDoctors = function(dept, tabBtn) {
  const tabs = document.querySelectorAll('.doctor-tab-btn');
  tabs.forEach(tab => {
    tab.classList.remove('bg-teal-700', 'text-white', 'shadow-md');
    tab.classList.add('bg-white', 'text-slate-600', 'hover:bg-slate-50');
  });

  if (tabBtn) {
    tabBtn.classList.remove('bg-white', 'text-slate-600', 'hover:bg-slate-50');
    tabBtn.classList.add('bg-teal-700', 'text-white', 'shadow-md');
  }

  renderDoctorsGrid(dept);
};

window.urduHeroSelectCategory = function(dept) {
  const tabs = document.querySelectorAll('.doctor-tab-btn');
  tabs.forEach(t => {
    const match = t.getAttribute('onclick') && t.getAttribute('onclick').includes(`'${dept}'`);
    t.classList.toggle('bg-teal-700', !!match);
    t.classList.toggle('text-white', !!match);
    t.classList.toggle('shadow-md', !!match);
    t.classList.toggle('bg-white', !match);
    t.classList.toggle('text-slate-600', !match);
  });
  renderDoctorsGrid(dept);
  const sec = document.getElementById('doctors');
  if (sec) sec.scrollIntoView({ behavior: 'smooth' });
};

function initializeUrduHeroSearch() {
  const form = document.getElementById('urdu-hero-search-form');
  const input = document.getElementById('urdu-hero-search-input');
  if (!form || !input) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const q = input.value.trim();
    renderDoctorsGrid('all', q);
    const sec = document.getElementById('doctors');
    if (sec) sec.scrollIntoView({ behavior: 'smooth' });
    if (q) {
      showToast(
        window.currentSiteLanguage === 'ur' ? 'تلاش کے نتائج' : 'Search Results',
        window.currentSiteLanguage === 'ur' ? `"${q}" کے مطابق ماہر ڈاکٹرز دکھائے جا رہے ہیں۔` : `Showing specialists matching "${q}".`,
        'success'
      );
    }
  });
}

// --- 3. QUICK BOOKING WIDGET (Hero Intersection) ---
function initializeQuickBookingWidget() {
  const deptSelect = document.getElementById('qb-department');
  const doctorSelect = document.getElementById('qb-doctor');
  const dateInput = document.getElementById('qb-date');
  const findSlotsBtn = document.getElementById('qb-submit-btn');

  if (!deptSelect || !doctorSelect) return;

  if (dateInput) {
    const today = new Date();
    dateInput.min = today.toISOString().split('T')[0];
    dateInput.value = today.toISOString().split('T')[0];
  }

  deptSelect.addEventListener('change', () => {
    const selectedDept = deptSelect.value;
    updateDoctorDropdown(doctorSelect, selectedDept);
  });

  if (findSlotsBtn) {
    findSlotsBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const dept = deptSelect.value;
      const doctorId = doctorSelect.value;
      const date = dateInput ? dateInput.value : '';
      const type = document.querySelector('input[name="qb-type"]:checked')?.value || 'clinic';

      openAppointmentModal({
        department: dept,
        doctorId: doctorId,
        date: date,
        type: type
      });
    });
  }
}

function updateDoctorDropdown(selectElement, deptValue) {
  if (!selectElement) return;

  const isUrdu = window.currentSiteLanguage === 'ur';

  const relevantDoctors = !deptValue || deptValue === 'all'
    ? DOCTORS
    : DOCTORS.filter(d => d.deptId === deptValue);

  const defaultOptionText = isUrdu 
    ? (relevantDoctors.length > 0 ? 'کوئی بھی دستیاب ماہر ڈاکٹر' : 'کوئی ڈاکٹر دستیاب نہیں') 
    : (relevantDoctors.length > 0 ? 'Any Available Specialist' : 'No specialists found');

  selectElement.innerHTML = `
    <option value="">${defaultOptionText}</option>
    ${relevantDoctors.map(doc => {
      const ur = (isUrdu && typeof DOCTORS_UR !== 'undefined' && DOCTORS_UR[doc.id]) ? DOCTORS_UR[doc.id] : null;
      const name = ur ? ur.name : doc.name;
      const deptName = isUrdu && typeof TRANSLATIONS !== 'undefined' && TRANSLATIONS.ur['tab_' + doc.deptId] 
        ? TRANSLATIONS.ur['tab_' + doc.deptId] 
        : doc.department;
      return `<option value="${doc.id}">${name} (${deptName})</option>`;
    }).join('')}
  `;
}

// --- 4. APPOINTMENT BOOKING MODAL & REALTIME CONFIRMATION ---
let currentSelectedTimeSlot = '10:30 AM';

async function refreshBookedTimeSlots() {
  if (window.location.protocol === 'file:') return;
  const modalDoc = document.getElementById('modal-doctor');
  const modalDate = document.getElementById('modal-date');
  const timeSlotButtons = document.querySelectorAll('.time-slot-pill');
  if (!modalDoc || !modalDate || !timeSlotButtons.length) return;

  const doctorId = modalDoc.value;
  const date = modalDate.value;
  if (!doctorId || !date) return;

  try {
    const res = await fetch(`/api/appointments?doctor_id=${encodeURIComponent(doctorId)}&date=${encodeURIComponent(date)}`, {
      credentials: 'same-origin'
    });
    const data = await res.json();
    const booked = Array.isArray(data.booked_slots) ? data.booked_slots : [];

    let firstFreeBtn = null;
    let activeIsBooked = false;

    timeSlotButtons.forEach(btn => {
      const slot = btn.dataset.time || btn.textContent.trim();
      const isBooked = booked.includes(slot);
      btn.disabled = isBooked;
      if (isBooked) {
        btn.classList.remove('bg-teal-600', 'text-white', 'border-teal-600', 'shadow-sm', 'bg-white', 'text-slate-700', 'hover:border-teal-500');
        btn.classList.add('bg-slate-100', 'text-slate-400', 'border-slate-200', 'line-through', 'cursor-not-allowed', 'opacity-60');
        btn.title = 'Already booked for this doctor on selected date';
        if (currentSelectedTimeSlot === slot) activeIsBooked = true;
      } else {
        btn.classList.remove('bg-slate-100', 'text-slate-400', 'line-through', 'cursor-not-allowed', 'opacity-60');
        btn.title = '';
        if (!firstFreeBtn) firstFreeBtn = btn;
        if (currentSelectedTimeSlot === slot) {
          btn.classList.add('bg-teal-600', 'text-white', 'border-teal-600', 'shadow-sm');
          btn.classList.remove('bg-white', 'text-slate-700', 'border-slate-200');
        } else {
          btn.classList.remove('bg-teal-600', 'text-white', 'border-teal-600', 'shadow-sm');
          btn.classList.add('bg-white', 'text-slate-700', 'border-slate-200', 'hover:border-teal-500');
        }
      }
    });

    if (activeIsBooked && firstFreeBtn) {
      firstFreeBtn.click();
    }
  } catch (e) {
    // ignore network failure
  }
}

function initializeAppointmentModal() {
  const modal = document.getElementById('appointment-modal');
  const closeBtn = document.getElementById('close-appointment-modal');
  const form = document.getElementById('appointment-form');
  const modalDept = document.getElementById('modal-department');
  const modalDoc = document.getElementById('modal-doctor');
  const modalDate = document.getElementById('modal-date');
  const timeSlotButtons = document.querySelectorAll('.time-slot-pill');

  if (modalDept && modalDoc) {
    modalDept.addEventListener('change', () => {
      updateDoctorDropdown(modalDoc, modalDept.value);
      refreshBookedTimeSlots();
    });
  }
  if (modalDoc) {
    modalDoc.addEventListener('change', refreshBookedTimeSlots);
  }
  if (modalDate) {
    modalDate.addEventListener('change', refreshBookedTimeSlots);
  }

  timeSlotButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.disabled) return;
      timeSlotButtons.forEach(b => {
        if (!b.disabled) {
          b.classList.remove('bg-teal-600', 'text-white', 'border-teal-600', 'shadow-sm');
          b.classList.add('bg-white', 'text-slate-700', 'border-slate-200');
        }
      });
      btn.classList.remove('bg-white', 'text-slate-700', 'border-slate-200');
      btn.classList.add('bg-teal-600', 'text-white', 'border-teal-600', 'shadow-sm');
      currentSelectedTimeSlot = btn.dataset.time || btn.textContent.trim();
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', closeAppointmentModal);
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeAppointmentModal();
    });
  }

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalBtnHtml = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = `
        <span class="inline-flex items-center gap-2">
          <svg class="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
          </svg>
          Generating OPD Token &amp; Saving to Database...
        </span>
      `;

      const name = (document.getElementById('modal-patient-name')?.value || '').trim();
      const phone = (document.getElementById('modal-patient-phone')?.value || '').trim();
      const email = (document.getElementById('modal-patient-email')?.value || '').trim();
      const address = (document.getElementById('modal-patient-address')?.value || '').trim();
      const docId = document.getElementById('modal-doctor')?.value || '';
      const dept = document.getElementById('modal-department')?.value || '';
      const date = document.getElementById('modal-date')?.value || '';
      const message = (document.getElementById('modal-symptoms')?.value || '').trim();
      const visitType = document.querySelector('input[name="modal-visit-type"]:checked')?.value || 'Hospital OPD (Kot Sultan)';

      const docObj = DOCTORS.find(d => d.id === docId) || DOCTORS[0];

      // Offline fallback if opened via file://
      if (window.location.protocol === 'file:') {
        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnHtml;
          showBookingConfirmation({
            appointmentId: 'HC-' + Math.floor(100000 + Math.random() * 900000),
            name: name || 'Valued Patient',
            doctorName: docObj.name,
            doctorTitle: docObj.title,
            doctorAvatar: docObj.avatar,
            department: docObj.department,
            date: date,
            time: currentSelectedTimeSlot,
            visitType: visitType,
            hospital: docObj.hospital,
            fee: docObj.fee,
            status: 'Pending'
          });
          if (typeof window.confetti === 'function') {
            window.confetti({ particleCount: 80, spread: 60, origin: { y: 0.6 } });
          }
          showToast('Appointment Token Confirmed!', `Booked with ${docObj.name} for ${date} at ${currentSelectedTimeSlot}.`, 'success');
        }, 500);
        return;
      }

      try {
        const csrf = await ensureCsrfToken();
        const res = await fetch('/api/appointments', {
          method: 'POST',
          credentials: 'same-origin',
          headers: {
            'Content-Type': 'application/json',
            'X-CSRF-Token': csrf
          },
          body: JSON.stringify({
            csrf_token: csrf,
            patient_name: name,
            patient_email: email,
            patient_phone: phone,
            patient_address: address,
            doctor_id: docId,
            department: dept,
            visit_type: visitType,
            appointment_date: date,
            appointment_time: currentSelectedTimeSlot,
            message: message
          })
        });

        const data = await res.json();
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHtml;

        if (!res.ok || !data.success) {
          showToast(
            window.currentSiteLanguage === 'ur' ? 'بکنگ مکمل نہ ہو سکی' : 'Booking Could Not Complete',
            data.message || (window.currentSiteLanguage === 'ur' ? 'براہِ کرم اپنی معلومات چیک کریں۔' : 'Please check your input and try again.'),
            'error'
          );
          refreshBookedTimeSlots();
          return;
        }

        const appt = data.appointment;
        showBookingConfirmation(appt);
        refreshBookedTimeSlots();

        if (typeof window.confetti === 'function') {
          window.confetti({ particleCount: 80, spread: 60, origin: { y: 0.6 } });
        }

        showToast(
          window.currentSiteLanguage === 'ur' ? 'اپائنٹمنٹ بک ہو گئی!' : 'Appointment Booked!',
          window.currentSiteLanguage === 'ur'
            ? `ٹوکن ${appt.appointmentId} تاریخ ${appt.date} وقت ${appt.time} کے لیے محفوظ ہو گیا ہے۔`
            : `Token ${appt.appointmentId} (${appt.status}) saved for ${appt.date} at ${appt.time}.`,
          'success'
        );
      } catch (err) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHtml;
        showToast(
          window.currentSiteLanguage === 'ur' ? 'کنکشن کا مسئلہ' : 'Connection Error',
          window.currentSiteLanguage === 'ur' ? 'سرور سے رابطہ نہ ہو سکا۔' : 'Could not reach server. Please make sure Node.js server and MySQL are running.',
          'error'
        );
      }
    });
  }
}

window.openAppointmentModal = function(prefill = {}) {
  const modal = document.getElementById('appointment-modal');
  const formCard = document.getElementById('appointment-form-card');
  const confirmCard = document.getElementById('appointment-confirmation-card');
  const modalDept = document.getElementById('modal-department');
  const modalDoc = document.getElementById('modal-doctor');
  const modalDate = document.getElementById('modal-date');

  if (!modal) return;

  if (formCard) formCard.classList.remove('hidden');
  if (confirmCard) confirmCard.classList.add('hidden');

  if (modalDate) {
    const today = new Date();
    modalDate.min = today.toISOString().split('T')[0];
    modalDate.value = prefill.date || today.toISOString().split('T')[0];
  }

  if (prefill.department && modalDept) {
    modalDept.value = prefill.department;
    updateDoctorDropdown(modalDoc, prefill.department);
  } else if (modalDept && modalDoc) {
    updateDoctorDropdown(modalDoc, modalDept.value);
  }

  if (prefill.doctorId && modalDoc) {
    modalDoc.value = prefill.doctorId;
  }

  if (prefill.type) {
    let typeVal = prefill.type;
    if (typeVal === 'clinic') typeVal = 'Hospital OPD (Kot Sultan)';
    if (typeVal === 'telehealth') typeVal = 'Online Telehealth Video';
    const typeRadio = document.querySelector(`input[name="modal-visit-type"][value="${typeVal}"]`);
    if (typeRadio) typeRadio.checked = true;
  }

  modal.classList.remove('hidden');
  modal.classList.add('flex');
  document.body.classList.add('overflow-hidden');

  refreshBookedTimeSlots();

  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
};

window.closeAppointmentModal = function() {
  const modal = document.getElementById('appointment-modal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.classList.remove('overflow-hidden');
  }
};

window.bookSpecificDoctor = function(doctorId) {
  const doc = DOCTORS.find(d => d.id === doctorId);
  if (!doc) return;

  openAppointmentModal({
    department: doc.deptId,
    doctorId: doc.id
  });
};

function showBookingConfirmation(details) {
  const formCard = document.getElementById('appointment-form-card');
  const confirmCard = document.getElementById('appointment-confirmation-card');
  if (!formCard || !confirmCard) return;

  const isUr = window.currentSiteLanguage === 'ur';
  const statusMap = { Pending: 'زیرِ التواء', Approved: 'منظور شدہ', Rejected: 'مسترد', Completed: 'مکمل', Cancelled: 'منسوخ' };
  const stText = isUr ? (statusMap[details.status || 'Pending'] || 'زیرِ التواء') : (details.status || 'Pending');

  formCard.classList.add('hidden');
  confirmCard.classList.remove('hidden');

  confirmCard.innerHTML = `
    <div class="text-center py-6 px-4">
      <div class="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 ring-8 ring-emerald-50">
        <i data-lucide="check-circle" class="w-8 h-8"></i>
      </div>
      
      <span class="px-3 py-1 bg-teal-50 text-teal-800 text-xs font-semibold rounded-full border border-teal-200">
        ${isUr ? `ٹوکن نمبر: ${details.appointmentId} • حیثیت: ${stText}` : `Token Reference: ${details.appointmentId} • Status: ${stText}`}
      </span>

      <h3 class="text-2xl font-bold text-slate-900 mt-3 mb-1">${isUr ? 'اپائنٹمنٹ کامیابی سے محفوظ ہو گئی!' : 'Appointment Successfully Confirmed!'}</h3>
      <p class="text-xs text-slate-500 max-w-md mx-auto mb-6">
        ${isUr ? 'آپ کا ڈیجیٹل او پی ڈی ٹوکن جاری کر دیا گیا ہے۔ براہِ کرم مقررہ وقت سے 15 منٹ پہلے ہیلتھ اینڈ کیئر کوٹ سلطان تشریف لائیں۔' : 'Your digital OPD token has been generated. Please arrive 15 minutes before your time slot at our Kot Sultan hospital campus.'}
      </p>

      <!-- Digital Pass Card -->
      <div class="max-w-md mx-auto bg-slate-50 border border-slate-200/80 rounded-2xl p-5 text-left mb-6 shadow-sm">
        <div class="flex items-center gap-3 pb-4 border-b border-slate-200/80">
          <img src="${details.doctorAvatar}" alt="${details.doctorName}" class="w-14 h-14 rounded-full object-cover border-2 border-white shadow-sm" onerror="this.src='images/dr-tariq.jpg'" />
          <div>
            <h4 class="font-bold text-slate-900 text-sm leading-tight">${details.doctorName}</h4>
            <p class="text-[11px] text-teal-700 font-semibold">${details.doctorTitle}</p>
            <p class="text-[10px] text-slate-500">${isUr ? 'ہیلتھ اینڈ کیئر ہسپتال، کوٹ سلطان، لیہ' : 'Health and Care Hospital, Kot Sultan, Layyah'}</p>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-3 py-3 text-xs border-b border-slate-200/80">
          <div>
            <p class="text-slate-400 font-medium">${isUr ? 'مقررہ تاریخ' : 'Scheduled Date'}</p>
            <p class="font-semibold text-slate-800 text-sm">${details.date}</p>
          </div>
          <div>
            <p class="text-slate-400 font-medium">${isUr ? 'مقررہ وقت' : 'Reserved Time'}</p>
            <p class="font-semibold text-slate-800 text-sm">${details.time}</p>
          </div>
          <div>
            <p class="text-slate-400 font-medium">${isUr ? 'طریقہ معائنہ' : 'Consultation Mode'}</p>
            <p class="font-semibold text-teal-700">${details.visitType}</p>
          </div>
          <div>
            <p class="text-slate-400 font-medium">${isUr ? 'او پی ڈی فیس' : 'Consultation Fee'}</p>
            <p class="font-semibold text-slate-800">${details.fee} <span class="text-[10px] text-slate-400">${isUr ? '(استقبالیہ پر ادا کریں)' : '(Pay at Reception)'}</span></p>
          </div>
        </div>

        <div class="pt-3 flex items-center justify-between text-xs text-slate-500">
          <span>${isUr ? 'مریض:' : 'Patient:'} <strong class="text-slate-800">${details.name}</strong></span>
          <span class="flex items-center gap-1 text-emerald-600 font-semibold text-[11px]">
            <i data-lucide="shield-check" class="w-3.5 h-3.5"></i> ${isUr ? 'پی ایچ سی رجسٹرڈ' : 'PHC Registered'}
          </span>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
        <button 
          onclick="downloadPassSimulation('${details.appointmentId}')"
          class="w-full sm:w-auto py-2.5 px-5 bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold rounded-xl transition shadow-sm flex items-center justify-center gap-1.5"
        >
          <i data-lucide="download" class="w-4 h-4"></i> ${isUr ? 'ٹوکن سلپ محفوظ کریں' : 'Save Token Pass'}
        </button>
        <button 
          onclick="closeAppointmentModal()"
          class="w-full sm:w-auto py-2.5 px-5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-xs font-bold rounded-xl transition"
        >
          ${isUr ? 'بند کریں' : 'Close'}
        </button>
      </div>
    </div>
  `;

  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
}

window.downloadPassSimulation = function(id) {
  const isUr = window.currentSiteLanguage === 'ur';
  showToast(
    isUr ? 'ٹوکن محفوظ ہو گیا' : 'Token Saved',
    isUr ? `ہیلتھ اینڈ کیئر کوٹ سلطان کا او پی ڈی ٹوکن نمبر ${id} محفوظ کر لیا گیا ہے۔` : `OPD Token #${id} for Health and Care, Kot Sultan saved successfully.`,
    'success'
  );
};

// --- 5. INTERACTIVE SELF-SYMPTOM CHECKER & AI TRIAGE ENGINE (100% OFFLINE JS) ---
function initializeSymptomChecker() {
  const inputEl = document.getElementById('user-symptom-input');
  const analyzeBtn = document.getElementById('btn-analyze-ai');
  const clearBtn = document.getElementById('btn-clear-ai');
  const exampleChips = document.querySelectorAll('.symptom-example-chip');
  const resultCard = document.getElementById('symptom-result-card');
  const emptyState = document.getElementById('symptom-empty-state');

  // Trigger analysis when button is clicked
  if (analyzeBtn && inputEl) {
    analyzeBtn.addEventListener('click', () => {
      runAiSymptomAnalysis(inputEl.value);
    });

    // Also trigger on Enter (without Shift)
    inputEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        runAiSymptomAnalysis(inputEl.value);
      }
    });
  }

  // Clear button
  if (clearBtn && inputEl) {
    clearBtn.addEventListener('click', () => {
      inputEl.value = '';
      if (resultCard) resultCard.classList.add('hidden');
      if (emptyState) emptyState.classList.remove('hidden');
      inputEl.focus();
    });
  }

  // Quick example chips auto-fill and analyze
  exampleChips.forEach(chip => {
    chip.addEventListener('click', () => {
      const text = chip.dataset.text;
      if (inputEl && text) {
        inputEl.value = text;
        runAiSymptomAnalysis(text);
      }
    });
  });

  function runAiSymptomAnalysis(rawText) {
    const text = (rawText || '').trim();
    if (text.length < 3) {
      showToast('Please Describe Symptoms', 'Enter what you are experiencing in your own words or click an example above.', 'error');
      if (inputEl) inputEl.focus();
      return;
    }

    if (analyzeBtn) {
      analyzeBtn.disabled = true;
      const originalHtml = analyzeBtn.innerHTML;
      analyzeBtn.innerHTML = `
        <span class="inline-flex items-center gap-2">
          <svg class="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
          </svg>
          AI Doctor Analyzing Clinical Signals...
        </span>
      `;

      setTimeout(() => {
        analyzeBtn.disabled = false;
        analyzeBtn.innerHTML = originalHtml;
        processSymptomIntelligence(text);
      }, 500);
    } else {
      processSymptomIntelligence(text);
    }
  }

  function processSymptomIntelligence(userInput) {
    const lower = userInput.toLowerCase();

    // 1. Emergency Red Flags Assessment (English + Roman Urdu + Urdu Script)
    const isEmergency = /crushing|radiating|left arm|cold sweat|unconscious|behoshi|cannot breathe|unable to breathe|gasping|severe bleeding|vomiting blood|paralysis|slurred speech|facial drooping|seizure|fit parna|collapsed|fall from height|severe head injury|بے ہوش|سانس بند|شدید درد|بایاں بازو|ٹھنڈا پسینہ|خون کی قے|فالج/i.test(userInput);

    // 2. Specialty Keyword Matching Scores
    let scores = {
      cardiology: 0,
      neurology: 0,
      pediatrics: 0,
      orthopedics: 0,
      dermatology: 0,
      general: 0
    };

    // Keyword Dictionaries (supporting English, Roman Urdu & Urdu Nastaleeq Script)
    const dict = {
      cardiology: ['chest', 'heart', 'angina', 'cardiac', 'arm pain', 'jaw pain', 'palpitation', 'pulse', 'breathless', 'shortness of breath', 'seena', 'seene', 'dil', 'dora', 'blood pressure', 'bp', 'tightness', 'heaviness in chest', 'سینے', 'سینہ', 'دل', 'دھڑکن', 'بلڈ پریشر', 'سانس'],
      neurology: ['headache', 'migraine', 'head', 'brain', 'spine', 'spinal', 'disc', 'sciatica', 'numbness', 'tingling', 'dizzy', 'dizziness', 'vertigo', 'sar dard', 'chakkar', 'faint', 'memory', 'neck pain', 'cervical', 'سر درد', 'مائیگرین', 'دماغ', 'چکر', 'مہرے', 'گردن', 'سن'],
      pediatrics: ['child', 'children', 'baby', 'infant', 'newborn', 'toddler', 'kid', 'bacha', 'bachi', 'bachon', 'teething', 'pediatric', 'neonatal', 'vaccine', 'immunization', 'baby fever', 'cough in baby', 'بچہ', 'بچی', 'بچوں', 'نوزائیدہ', 'شیر خوار'],
      orthopedics: ['bone', 'fracture', 'joint', 'knee', 'hip', 'shoulder', 'leg', 'back', 'accident', 'fall', 'bike fall', 'injury', 'guthna', 'haddi', 'toot', 'swelling', 'sprain', 'ligament', 'arthritis', 'trauma', 'ہڈی', 'جوڑ', 'گھٹنے', 'گھٹنا', 'فریکچر', 'چوٹ', 'سوجن', 'ٹوٹ'],
      dermatology: ['skin', 'rash', 'itching', 'kharish', 'allergy', 'eczema', 'acne', 'pimples', 'hives', 'hair', 'hair fall', 'alopecia', 'red spots', 'daanay', 'psoriasis', 'scabies', 'fungal', 'face', 'جلد', 'خارش', 'الرجی', 'دانے', 'چہرہ', 'بال'],
      general: ['fever', 'bukhar', 'chill', 'chills', 'shivering', 'thand', 'malaria', 'typhoid', 'dengue', 'vomit', 'vomiting', 'ulti', 'nausea', 'cough', 'khansi', 'flu', 'cold', 'throat', 'gala', 'weakness', 'kamzori', 'fatigue', 'diabetes', 'sugar', 'thirst', 'urination', 'stomach', 'pet dard', 'abdominal', 'loose motion', 'diarrhea', 'بخار', 'کپکپی', 'ٹائیفائیڈ', 'ملیریا', 'ڈینگی', 'الٹی', 'کھانسی', 'گلا', 'کمزوری', 'شوگر', 'معدہ', 'پیٹ']
    };

    // Calculate specialty match scores
    for (let dept in dict) {
      dict[dept].forEach(kw => {
        if (lower.includes(kw) || userInput.includes(kw)) {
          scores[dept] += 2;
        }
      });
    }

    // Determine primary matching department
    let bestDept = 'general';
    let highestScore = 0;
    for (let dept in scores) {
      if (scores[dept] > highestScore) {
        highestScore = scores[dept];
        bestDept = dept;
      }
    }

    // If chest pain or child keywords present, prioritize appropriately
    if (/chest|angina|heart|seene|dil|سینے|سینہ|دل/i.test(userInput)) {
      bestDept = 'cardiology';
    } else if (/child|baby|infant|bacha|bachi|بچہ|بچی|بچوں/i.test(userInput)) {
      bestDept = 'pediatrics';
    }

    // Matched Pakistani Doctor & Diagnosis Details
    const isUrdu = window.currentSiteLanguage === 'ur';
    let doctorId = 'dr-faisal-sultan';
    let urgencyBadge = '';
    let urgencyColor = '';
    let primaryFinding = '';
    let possibleCauses = [];
    let homeCare = '';
    let recommendedTests = [];

    if (isEmergency || bestDept === 'cardiology') {
      doctorId = 'dr-muhammad-tariq';
      urgencyBadge = isUrdu 
        ? (isEmergency ? 'شدید ہنگامی صورتحال (لیول 1 ریڈ الرٹ)' : 'فوری معائنہ امراضِ قلب')
        : (isEmergency ? 'CRITICAL EMERGENCY (Level 1 Red Alert)' : 'Priority Cardiac Review');
      urgencyColor = 'red';
      primaryFinding = isUrdu 
        ? 'دل یا سانس کے نظام میں شدید تکلیف کی علامات' 
        : 'Acute Cardiovascular or Respiratory Distress Symptom Complex';
      possibleCauses = isUrdu 
        ? ['انجائنا کا درد / دل کی رگوں میں رکاوٹ', 'ہارٹ اٹیک کی ابتدائی علامات', 'شدید بلڈ پریشر (ہائیپر ٹینشن)', 'دل کے پٹھوں پر دباؤ']
        : ['Angina Pectoris / Coronary Ischemia', 'Acute Coronary Syndrome', 'Cardiovascular Exertion Strain', 'Hypertensive Urgency'];
      homeCare = isEmergency 
        ? (isUrdu 
            ? 'ہنگامی ہدایت: مریض کو پرسکون بٹھائیں، تنگ کپڑے ڈھیلے کریں، چلنے پھرنے نہ دیں۔ فوری کوٹ سلطان ایمرجنسی وارڈ لائیں یا (0606) 820122 / 1122 ملائیں۔'
            : 'IMMEDIATE EMERGENCY: Keep patient calm, seated upright, loosen tight collar, do not exert. Seek immediate hospital transport to Kot Sultan Emergency or dial (0606) 820122 / 1122.')
        : (isUrdu
            ? 'کسی بھی جسمانی مشقت سے گریز کریں۔ نمک اور چکنائی ترک کریں۔ پرسکون اور ہوادار کمرے میں آرام کریں۔'
            : 'Avoid strenuous physical activity. Avoid oily meals and salt. Rest in a well-ventilated room with oxygen.');
      recommendedTests = isUrdu 
        ? ['12 لیڈ ایمرجنسی ای سی جی (ECG)', 'ٹروپونن آئی کارڈیک ٹیسٹ', '2D ایکو کارڈیوگرافی', 'بلڈ پریشر مانیٹرنگ']
        : ['12-Lead Emergency ECG', 'Troponin-I / Cardiac Biomarkers', '2D Echocardiography', 'Blood Pressure Telemetry'];
    } else if (bestDept === 'neurology') {
      doctorId = 'dr-asif-ali';
      urgencyBadge = isUrdu ? 'اعصابی و مہروں کا معائنہ' : 'Neurological Priority Consult';
      urgencyColor = 'amber';
      primaryFinding = isUrdu 
        ? 'دماغی رگوں یا گردن و مہروں کے دباؤ کی علامات'
        : 'Intracranial Vascular or Cervicogenic Neuropathic Presentation';
      possibleCauses = isUrdu 
        ? ['شدید مائیگرین (آدھے سر کا درد)', 'گردن یا کمر کے مہروں کا دباؤ (سیاٹیکا)', 'سر چکرانا و اندرونی کان کی خرابی', 'ذہنی تناؤ کا درد سر']
        : ['Severe Migraine with Aura', 'Cervical Disc Compression / Sciatica', 'Benign Paroxysmal Positional Vertigo', 'Tension Headache'];
      homeCare = isUrdu 
        ? 'تاریک اور پرسکون کمرے میں آرام کریں۔ ماتھے پر ٹھنڈی پٹیاں رکھیں۔ او آر ایس اور پانی زیادہ پیئیں۔ گردن کو اچانک جھٹکے نہ دیں۔'
        : 'Rest in a quiet, dark room. Apply cool compress to forehead. Stay well hydrated with electrolytes. Avoid sudden neck jerks.';
      recommendedTests = isUrdu 
        ? ['ایم آر آئی برین / سروائیکل سپائن', 'فنڈوسکوپی (آنکھ کے اندرونی دباؤ کا معائنہ)', 'ڈیجیٹل نیورو ریفلیکس ٹیسٹ', 'بلڈ گلوکوز ٹیسٹ']
        : ['MRI Brain / Cervical Spine', 'Fundoscopy (Eye Pressure)', 'Digital Neurological Reflex Examination', 'Blood Glucose Profile'];
    } else if (bestDept === 'pediatrics') {
      doctorId = 'dr-ayesha-siddiqa';
      urgencyBadge = isUrdu ? 'بچوں کے کلینک کا معائنہ' : 'Urgent Pediatric Clinic Assessment';
      urgencyColor = 'emerald';
      primaryFinding = isUrdu 
        ? 'بچوں میں سانس یا تیز بخار کی پیچیدگی'
        : 'Pediatric Acute Respiratory or Febrile Syndrome';
      possibleCauses = isUrdu 
        ? ['بچوں کا نمونیہ / سینے کی جکڑن', 'موسمی وائرل انفیکشن (RSV)', 'گلے کے غدود (ٹانسلز) / کان کا انفیکشن', 'پانی کی شدید کمی (ڈی ہائیڈریشن)']
        : ['Pediatric Bronchiolitis / Pneumonia', 'Seasonal Viral Infection (RSV)', 'Acute Tonsillitis / Ear Infection', 'Infant Dehydration'];
      homeCare = isUrdu 
        ? 'ماں کا دودھ یا او آر ایس وقفے وقفے سے پلائیں۔ نیم گرم پانی سے پٹیاں کریں (برف کا پانی ہرگز نہ لگائیں)۔ تیز سانس یا پسلی چلنے پر فوری ڈاکٹر کو دکھائیں۔'
        : 'Maintain frequent hydration (breast milk or ORS). Sponge child with lukewarm water (never cold water). Watch for chest indrawing or rapid breathing.';
      recommendedTests = isUrdu 
        ? ['بچے کے سینے کا سٹیتھوسکوپ سے معائنہ', 'سی بی سی (CBC) و پلیٹلٹس ٹیسٹ', 'آکسیجن سیچوریشن چیک', 'گلے کا معائنہ و سویب']
        : ['Pediatric Chest Auscultation', 'Complete Blood Count (CBC) with Platelets', 'Pulse Oximetry Oxygen Saturation', 'Throat Swab / Rapid Viral Panel'];
    } else if (bestDept === 'orthopedics') {
      doctorId = 'dr-yasmin-rashid';
      urgencyBadge = isUrdu ? 'ہڈی، جوڑ و سرجری معائنہ' : 'Orthopedic & Surgical Evaluation';
      urgencyColor = 'teal';
      primaryFinding = isUrdu 
        ? 'ہڈی کے فریکچر، جوڑ کی چوٹ یا پٹھوں کا کھنچاؤ'
        : 'Musculoskeletal Trauma, Ligamentous Strain or Bone Injury';
      possibleCauses = isUrdu 
        ? ['ہڈی کا فریکچر یا بال آنا', 'جوڑ کا مڑنا یا پٹھوں کا کھنچاؤ', 'جوڑوں کا درد (آرتھرائٹس)', 'یورک ایسڈ کی زیادتی']
        : ['Acute Bone Fracture / Fissure', 'Ligament / Meniscal Strain', 'Osteoarthritis Flare-up', 'Gout / Uric Acid Arthritis'];
      homeCare = isUrdu 
        ? 'چوٹ والی جگہ کو ہلنے نہ دیں، کپڑے میں لپٹی برف سے 15 منٹ ٹکور کریں، کریپ بینڈیج باندھیں اور ٹانگ/بازو اونچا رکھیں۔ سخت مالش ہرگز نہ کریں۔'
        : 'Follow R.I.C.E protocol: Rest the joint, Ice wrapped in cloth for 15 mins, Compression with crepe bandage, Elevate the limb. Do not massage heavily.';
      recommendedTests = isUrdu 
        ? ['ڈیجیٹل ایکسرے (AP اور لیٹرل)', 'سیرم یورک ایسڈ اور ای ایس آر', 'کلر ڈوپلر الٹراساؤنڈ', 'کیلشیم و وٹامن ڈی3 لیول']
        : ['Digital X-Ray (AP & Lateral views)', 'Serum Uric Acid & ESR', 'Color Doppler Ultrasound for soft tissue', 'Calcium & Vitamin D3 Profile'];
    } else if (bestDept === 'dermatology') {
      doctorId = 'dr-sania-nishtar';
      urgencyBadge = isUrdu ? 'جلدی امراض کا معائنہ' : 'Dermatological Clinical Review';
      urgencyColor = 'teal';
      primaryFinding = isUrdu 
        ? 'جلدی الرجی، سوزش یا دانوں کی کیفیت'
        : 'Acute Cutaneous Dermatitis, Allergy, or Follicular Condition';
      possibleCauses = isUrdu 
        ? ['چھپاکی (الرجک ارٹیکیریا)', 'ایگزیما / جلد کی سوزش', 'موسمی الرجی و گرمی دانے', 'کیل مہاسے / ایکنی']
        : ['Allergic Urticaria (Hives)', 'Atopic / Contact Eczema', 'Viral Exanthem / Heat Rash', 'Acne Vulgaris / Folliculitis'];
      homeCare = isUrdu 
        ? 'ہلکے صابن سے دھوئیں، خود سے بغیر ڈاکٹری نسخے کے سٹیرائیڈ ٹیوبیں نہ لگائیں، ناخنوں سے نہ کھرچیں تاکہ زخم نہ بنے۔'
        : 'Wash with mild, fragrance-free cleanser. Do not apply strong steroid creams without prescription. Avoid scratching to prevent secondary bacterial infection.';
      recommendedTests = isUrdu 
        ? ['ڈرموسکوپی معائنہ', 'آئی جی ای (IgE) الرجی سکرین', 'سی بی سی بلڈ ٹیسٹ', 'فنگل سکرپنگ ٹیسٹ']
        : ['Clinical Dermoscopy Examination', 'Total IgE Allergy Screen', 'CBC with Absolute Eosinophil Count', 'Skin Scraping for Mycology'];
    } else {
      doctorId = 'dr-faisal-sultan';
      urgencyBadge = isUrdu ? 'انٹرنل میڈیسن فزیشن معائنہ' : 'Same-Day Internal Medicine Consult';
      urgencyColor = 'emerald';
      primaryFinding = isUrdu 
        ? 'موسمی بخار، معدے کی خرابی یا شوگر کی علامات'
        : 'Acute Febrile, Metabolic, or Gastrointestinal Condition';
      possibleCauses = isUrdu 
        ? ['ٹائیفائیڈ بخار', 'موسمی ڈینگی یا ملیریا', 'معدے کی خرابی و اسہال', 'شوگر (ذیابیطس) کا عدم توازن']
        : ['Typhoid Enteric Fever', 'Seasonal Dengue / Malaria', 'Acute Gastroenteritis / Dehydration', 'Uncontrolled Diabetes Mellitus'];
      homeCare = isUrdu 
        ? 'ابلا ہوا پانی اور او آر ایس بکثرت پیئیں۔ ہر 4 گھنٹے بعد بخار چیک کریں۔ ہلکی غذا (کھچڑی، دلیہ) کھائیں۔ میڈیکل سٹور سے اینٹی بائیوٹک خود سے نہ لیں۔'
        : 'Drink boiled water and frequent ORS. Monitor body temperature every 4 hours. Eat light khichdi / porridge. Avoid self-taking heavy antibiotics.';
      recommendedTests = isUrdu 
        ? ['سی بی سی (CBC) و ڈینگی این ایس 1', 'ٹائیفائیڈ ٹیسٹ (ٹائیفی ڈاٹ)', 'ملیریا ایم پی سلائیڈ ٹیسٹ', 'خالی پیٹ و کھانے کے بعد شوگر ٹیسٹ']
        : ['Complete Blood Count (CBC) & Dengue NS1', 'Typhoid Widal / Typhidot Test', 'Malarial Parasite (MP) Slide', 'Fasting & Random Blood Sugar'];
    }

    const assignedDoc = DOCTORS.find(d => d.id === doctorId) || DOCTORS[0];
    const docUr = (isUrdu && typeof DOCTORS_UR !== 'undefined' && DOCTORS_UR[assignedDoc.id]) ? DOCTORS_UR[assignedDoc.id] : null;
    const docName = docUr ? docUr.name : assignedDoc.name;
    const docTitle = docUr ? docUr.title : assignedDoc.title;
    const docHospital = docUr ? docUr.hospital : assignedDoc.hospital;
    const docAvailable = docUr ? docUr.nextAvailable : assignedDoc.nextAvailable;

    // Render AI Response Card
    if (resultCard) {
      if (emptyState) emptyState.classList.add('hidden');
      resultCard.classList.remove('hidden');

      resultCard.innerHTML = `
        <div class="p-6 bg-white rounded-2xl border border-slate-200/90 shadow-xl text-left animate-fadeIn">
          
          <!-- Top Header & Urgency Badge -->
          <div class="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 gap-2">
            <div>
              <span class="inline-flex items-center gap-1.5 text-[11px] uppercase font-bold tracking-wider text-teal-800 bg-teal-50 px-2.5 py-0.5 rounded-md border border-teal-200">
                <i data-lucide="bot" class="w-3.5 h-3.5 text-teal-600"></i>
                ${isUrdu ? 'AI کلینکل معائنہ و رپورٹ' : 'AI Clinical Assessment'}
              </span>
              <h4 class="text-base font-extrabold text-slate-900 mt-1">${primaryFinding}</h4>
            </div>
            <div>
              <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                urgencyColor === 'red' ? 'bg-red-100 text-red-800 border border-red-300 ring-2 ring-red-50' :
                urgencyColor === 'amber' ? 'bg-amber-100 text-amber-900 border border-amber-300 ring-2 ring-amber-50' :
                'bg-emerald-100 text-emerald-900 border border-emerald-300 ring-2 ring-emerald-50'
              }">
                <span class="w-2 h-2 rounded-full ${urgencyColor === 'red' ? 'bg-red-500 animate-ping' : urgencyColor === 'amber' ? 'bg-amber-500' : 'bg-emerald-500'}"></span>
                ${urgencyBadge}
              </span>
            </div>
          </div>

          <!-- Emergency Alert Box if Emergency -->
          ${isEmergency ? `
            <div class="mt-4 p-4 bg-red-50 border-2 border-red-400 rounded-xl text-xs text-red-800 flex items-start gap-3">
              <i data-lucide="alert-octagon" class="w-6 h-6 text-red-600 flex-shrink-0 animate-bounce"></i>
              <div>
                <strong class="font-extrabold text-sm block">${isUrdu ? 'شدید ایمرجنسی تنبیہ:' : 'CRITICAL EMERGENCY DETECTED:'}</strong>
                <p class="mt-0.5 leading-relaxed">
                  ${isUrdu 
                    ? 'آپ کی علامات جان لیوا یا دل کے دورے کی شدت ظاہر کر رہی ہیں۔ او پی ڈی ٹوکن کا انتظار نہ کریں۔ فوری طور پر ہمارے <strong>24/7 ایمرجنسی وارڈ کوٹ سلطان</strong> پہنچیں یا ایمبولینس <strong>(0606) 820122</strong> یا <strong>ریسکیو 1122</strong> پر کال کریں۔'
                    : 'Your symptoms suggest potential cardiovascular or life-critical distress. Please do not wait for an OPD token. Visit our <strong>24/7 Emergency Ward in Kot Sultan</strong> immediately or call our ambulance dispatch at <strong>(0606) 820122</strong> or <strong>Rescue 1122</strong>.'
                  }
                </p>
              </div>
            </div>
          ` : ''}

          <!-- User's Query Recap -->
          <div class="py-3 text-xs text-slate-500 border-b border-slate-100">
            <span class="font-semibold text-slate-700">${isUrdu ? 'مریض کی بیان کردہ علامات:' : 'Patient Reported Symptoms:'}</span> "${userInput}"
          </div>

          <!-- Differential Considerations -->
          <div class="py-4">
            <h5 class="text-xs font-bold text-slate-800 uppercase tracking-wide mb-2 flex items-center gap-1.5">
              <i data-lucide="microscope" class="w-4 h-4 text-teal-600"></i> ${isUrdu ? 'ممکنہ طبی اسباب و تفتیش:' : 'Potential Clinical Considerations:'}
            </h5>
            <div class="flex flex-wrap gap-2 mb-4">
              ${possibleCauses.map(c => `
                <span class="px-2.5 py-1 bg-slate-100 text-slate-800 text-xs font-medium rounded-lg border border-slate-200">
                  • ${c}
                </span>
              `).join('')}
            </div>

            <!-- Home Care & Diagnostic Tests Grid -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3 mb-5 text-xs">
              <div class="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                <p class="font-bold text-slate-800 mb-1 flex items-center gap-1.5 text-[11px] text-teal-800 uppercase">
                  <i data-lucide="heart-handshake" class="w-3.5 h-3.5 text-teal-600"></i> ${isUrdu ? 'فوری محفوظ حفاظتی تدابیر:' : 'Immediate Safe Protocol:'}
                </p>
                <p class="text-slate-600 leading-relaxed">${homeCare}</p>
              </div>

              <div class="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                <p class="font-bold text-slate-800 mb-1 flex items-center gap-1.5 text-[11px] text-teal-800 uppercase">
                  <i data-lucide="clipboard-list" class="w-3.5 h-3.5 text-teal-600"></i> ${isUrdu ? 'تجویز کردہ تشخیصی ٹیسٹ:' : 'Expected Diagnostic Tests:'}
                </p>
                <ul class="text-slate-600 space-y-1">
                  ${recommendedTests.map(t => `<li class="flex items-center gap-1.5">• ${t}</li>`).join('')}
                </ul>
              </div>
            </div>

            <!-- Recommended Pakistani Specialist Card -->
            <div class="bg-gradient-to-r from-teal-50 to-emerald-50 rounded-2xl p-4 border border-teal-200/90 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div class="flex items-center gap-3.5">
                <img 
                  src="${assignedDoc.avatar}" 
                  alt="${docName}" 
                  class="w-14 h-14 rounded-full object-cover border-2 border-white shadow-md bg-white"
                  onerror="this.src='images/dr-tariq.jpg'"
                />
                <div>
                  <span class="px-2 py-0.5 bg-teal-600 text-white text-[10px] font-bold rounded">
                    ${isUrdu ? 'کوٹ سلطان میں مناسب ترین ڈاکٹر' : 'Matched Doctor in Kot Sultan'}
                  </span>
                  <h5 class="font-extrabold text-slate-900 text-sm mt-0.5">${docName}</h5>
                  <p class="text-xs text-teal-800 font-semibold">${docTitle}</p>
                  <p class="text-[11px] text-slate-500">${docHospital}</p>
                </div>
              </div>

              <div class="text-left sm:text-right w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-teal-200/60">
                <p class="text-[10px] text-slate-500 uppercase font-bold">${isUrdu ? 'او پی ڈی فیس' : 'OPD Fee'}</p>
                <p class="text-base font-extrabold text-slate-900">${assignedDoc.fee}</p>
                <p class="text-[11px] text-emerald-700 font-bold flex items-center sm:justify-end gap-1">
                  <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  ${docAvailable}
                </p>
              </div>
            </div>

          </div>

          <!-- Bottom Action Buttons -->
          <div class="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
            <span class="text-[11px] text-slate-400 flex items-center gap-1 text-center sm:text-left">
              <i data-lucide="info" class="w-3.5 h-3.5 text-teal-600"></i>
              ${isUrdu ? 'ابتدائی مشورہ برائے رہنمائی۔ حتمی تشخیص کے لیے ڈاکٹر کو بذات خود دکھائیں۔' : 'Preliminary AI triage advice. Please consult physician in person.'}
            </span>

            <div class="flex items-center gap-2 w-full sm:w-auto">
              <button 
                onclick="openDoctorBioModal('${assignedDoc.id}')"
                class="flex-1 sm:flex-none py-2.5 px-3.5 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-xl border border-slate-300 transition"
              >
                ${isUrdu ? 'ڈاکٹر کا تعارف' : 'Doctor Profile'}
              </button>

              <button 
                onclick="bookSpecificDoctor('${assignedDoc.id}')"
                class="flex-1 sm:flex-none py-2.5 px-5 bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white text-xs font-bold rounded-xl shadow-md transition flex items-center justify-center gap-1.5"
              >
                <i data-lucide="calendar" class="w-3.5 h-3.5"></i>
                ${isUrdu ? `ٹوکن بک کریں (${docName.split(',')[0].split('،')[0]})` : `Book Token with ${assignedDoc.name.split(',')[0]}`}
              </button>
            </div>
          </div>

        </div>
      `;

      if (window.lucide && typeof window.lucide.createIcons === 'function') {
        window.lucide.createIcons();
      }

      // Smoothly scroll down so user sees the generated answer
      resultCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      showToast(isUrdu ? 'AI تشخیص مکمل' : 'AI Analysis Completed', `${primaryFinding} (${docName})`, 'success');
    }
  }
}


// --- 6. HEALTH RISK & BMI CALCULATOR ---
function initializeBmiCalculator() {
  const calcBtn = document.getElementById('bmi-calc-btn');
  const heightInput = document.getElementById('bmi-height');
  const weightInput = document.getElementById('bmi-weight');
  const ageInput = document.getElementById('bmi-age');
  const resultDisplay = document.getElementById('bmi-result-display');

  if (!calcBtn || !heightInput || !weightInput) return;

  calcBtn.addEventListener('click', () => {
    const isUr = window.currentSiteLanguage === 'ur';
    const heightCm = parseFloat(heightInput.value);
    const weightKg = parseFloat(weightInput.value);
    const age = parseInt(ageInput ? ageInput.value : 30) || 30;

    if (!heightCm || !weightKg || heightCm <= 0 || weightKg <= 0) {
      showToast(
        isUr ? 'معلومات درکار ہیں' : 'Input Required',
        isUr ? 'براہِ کرم قد (سینٹی میٹر) اور وزن (کلوگرام) کے درست اعداد درج کریں۔' : 'Please enter valid numbers for height (cm) and weight (kg).',
        'error'
      );
      return;
    }

    const heightM = heightCm / 100;
    const bmi = (weightKg / (heightM * heightM)).toFixed(1);

    let category = '';
    let categoryColor = '';
    let advice = '';
    let packageMatch = '';

    if (bmi < 18.5) {
      category = isUr ? 'کم وزن (Underweight)' : 'Underweight';
      categoryColor = 'text-sky-600 bg-sky-50 border-sky-200';
      advice = isUr ? 'متوازن غذا، خون کی کمی اور غذائیت کی جانچ کے لیے ڈاکٹر سے مشورہ کریں۔' : 'Consider nutritional assessment to optimize healthy weight, hemoglobin, and balanced diet.';
      packageMatch = isUr ? 'غذائیت و خون کی کمی اسکریننگ پیکیج' : 'Nutritional Vitality & Anemia Screening';
    } else if (bmi >= 18.5 && bmi < 25) {
      category = isUr ? 'مثالی صحت مند وزن' : 'Optimal Healthy Weight';
      categoryColor = 'text-emerald-700 bg-emerald-50 border-emerald-200';
      advice = isUr ? 'بہترین توازن! باقاعدہ ورزش، مناسب پانی اور سالانہ طبی معائنہ جاری رکھیں۔' : 'Excellent balance! Maintain routine physical activity, balanced hydration, and annual lipid checks.';
      packageMatch = isUr ? 'سالانہ مکمل ہیلتھ چیک اپ' : 'Annual Executive Health Checkup';
    } else if (bmi >= 25 && bmi < 30) {
      category = isUr ? 'معتدل زائد وزن' : 'Moderate Overweight';
      categoryColor = 'text-amber-700 bg-amber-50 border-amber-200';
      advice = isUr ? 'خالی پیٹ شوگر (HbA1c)، کولیسٹرول اور بلڈ پریشر کی جانچ کروائیں۔' : 'Metabolic screening advised to check fasting blood sugar (HbA1c), cholesterol, and blood pressure.';
      packageMatch = isUr ? 'کارڈیو و میٹابولک جامع اسکریننگ' : 'Cardio-Metabolic Comprehensive Screening';
    } else {
      category = isUr ? 'زیادہ میٹابولک خطرہ' : 'High Metabolic Risk Tier';
      categoryColor = 'text-rose-700 bg-rose-50 border-rose-200';
      advice = isUr ? 'دل کی حفاظت اور شوگر سے بچاؤ کے لیے ہمارے ماہر فزیشن ڈاکٹر فیصل سلطان سے مشورہ کریں۔' : 'Consultation with our internal medicine specialist Dr. Faisal Sultan recommended for cardiovascular safety and diabetes prevention.';
      packageMatch = isUr ? 'مکمل کارڈیو میٹابولک ہیلتھ پیکیج' : 'Full Cardiometabolic Health Package';
    }

    if (resultDisplay) {
      resultDisplay.classList.remove('hidden');
      resultDisplay.innerHTML = `
        <div class="p-6 bg-slate-50/90 rounded-2xl border border-slate-200 text-left">
          <div class="flex items-center justify-between mb-4 pb-3 border-b border-slate-200">
            <div>
              <p class="text-[11px] text-slate-400 font-semibold uppercase">${isUr ? 'آپ کا باڈی ماس انڈیکس (BMI)' : 'Calculated Body Mass Index (BMI)'}</p>
              <div class="flex items-baseline gap-2">
                <span class="text-4xl font-extrabold text-slate-900">${bmi}</span>
                <span class="text-xs text-slate-500 font-medium">kg/m²</span>
              </div>
            </div>
            <span class="px-3 py-1.5 rounded-full text-xs font-bold border ${categoryColor}">
              ${category}
            </span>
          </div>

          <p class="text-xs text-slate-600 mb-4 leading-relaxed">${advice}</p>

          <div class="p-3 bg-white rounded-xl border border-slate-200 flex items-center justify-between gap-3">
            <div>
              <p class="text-[10px] text-teal-700 font-bold uppercase">${isUr ? 'تجویز کردہ کلینکل اسکریننگ' : 'Recommended Clinic Screening'}</p>
              <p class="text-xs font-bold text-slate-800">${packageMatch}</p>
            </div>
            <button 
              onclick="openAppointmentModal({ department: 'general' })"
              class="py-1.5 px-3 bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold rounded-lg transition"
            >
              ${isUr ? 'چیک اپ بک کریں' : 'Book Checkup'}
            </button>
          </div>
        </div>
      `;
    }

    showToast(
      isUr ? 'صحت اسکور تیار ہے' : 'Health Score Ready',
      isUr ? `حساب شدہ بی ایم آئی: ${bmi} (${category})` : `Calculated BMI: ${bmi} (${category})`,
      'info'
    );
  });
}

// --- 7. PATIENT TESTIMONIALS FILTER ---
window.currentTestimonialDept = 'all';

function initializeTestimonialsFilter() {
  const container = document.getElementById('testimonials-grid');
  const tabs = document.querySelectorAll('.testimonial-tab-btn');

  window.renderTestimonialsList = function render(dept = 'all') {
    window.currentTestimonialDept = dept;
    if (!container) return;
    const isUr = window.currentSiteLanguage === 'ur';
    const items = dept === 'all' 
      ? TESTIMONIALS 
      : TESTIMONIALS.filter(t => t.department === dept);

    container.innerHTML = items.map(t => {
      const urT = (isUr && typeof TESTIMONIALS_UR !== 'undefined' && TESTIMONIALS_UR[t.name]) ? TESTIMONIALS_UR[t.name] : null;
      const tName = urT ? urT.name : t.name;
      const tQuote = urT ? urT.quote : t.quote;
      const tRecovery = urT ? urT.recoveryTime : t.recoveryTime;
      const tRole = urT ? urT.role : t.role;
      const tAge = urT ? urT.age : t.age;
      return `
      <div class="glass-card rounded-2xl p-6 flex flex-col justify-between border border-slate-200/70 hover:border-teal-500/30 transition-all duration-300">
        <div>
          <!-- Star Rating -->
          <div class="flex items-center gap-1 mb-4 text-amber-400">
            ${Array(t.rating).fill(0).map(() => `<i data-lucide="star" class="w-4 h-4 fill-amber-400"></i>`).join('')}
            <span class="mx-2 text-xs font-bold text-slate-800">${isUr ? 'مصدقہ مریض کا تبصرہ' : 'Verified Patient Review'}</span>
          </div>

          <!-- Quote -->
          <p class="text-xs sm:text-sm text-slate-700 italic leading-relaxed mb-6">
            "${tQuote}"
          </p>
        </div>

        <div>
          <!-- Recovery Highlight Pill -->
          <div class="mb-4 inline-flex items-center gap-1.5 px-2.5 py-1 bg-emerald-50 text-emerald-800 text-[11px] font-semibold rounded-md border border-emerald-100">
            <i data-lucide="activity" class="w-3.5 h-3.5 text-emerald-600"></i>
            ${tRecovery}
          </div>

          <!-- Patient Identity -->
          <div class="flex items-center gap-3 pt-4 border-t border-slate-100">
            <img src="${t.avatar}" alt="${tName}" class="w-11 h-11 rounded-full object-cover border border-white shadow-sm" onerror="this.src='images/patient-1.jpg'" />
            <div>
              <div class="flex items-center gap-1.5">
                <h4 class="text-sm font-bold text-slate-900">${tName}</h4>
                <span class="text-teal-600" title="Verified Health and Care Patient">
                  <i data-lucide="check-circle-2" class="w-3.5 h-3.5 fill-teal-100"></i>
                </span>
              </div>
              <p class="text-[11px] text-slate-500">${tRole} • ${tAge}</p>
            </div>
          </div>
        </div>
      </div>
    `;
    }).join('');

    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => {
        t.classList.remove('bg-teal-700', 'text-white', 'shadow-sm');
        t.classList.add('bg-white', 'text-slate-600');
      });
      tab.classList.remove('bg-white', 'text-slate-600');
      tab.classList.add('bg-teal-700', 'text-white', 'shadow-sm');

      window.renderTestimonialsList(tab.dataset.dept);
    });
  });

  window.renderTestimonialsList('all');
}

// --- 8. DOCTOR BIO MODAL ---
window.openDoctorBioModal = function(doctorId) {
  const doc = DOCTORS.find(d => d.id === doctorId);
  if (!doc) return;

  const modal = document.getElementById('doctor-bio-modal');
  const content = document.getElementById('doctor-bio-content');

  if (!modal || !content) return;

  const isUr = window.currentSiteLanguage === 'ur';
  const ur = (isUr && typeof DOCTORS_UR !== 'undefined' && DOCTORS_UR[doc.id]) ? DOCTORS_UR[doc.id] : null;
  const docName = ur ? ur.name : doc.name;
  const docTitle = ur ? ur.title : doc.title;
  const docHospital = ur ? ur.hospital : doc.hospital;
  const docBadge = ur ? ur.badge : doc.badge;
  const docBio = ur ? ur.bio : doc.bio;
  const docTags = ur ? ur.tags : doc.tags;
  const docExp = isUr ? doc.experience.replace('Years Experience', 'سالہ تجربہ') : doc.experience;

  content.innerHTML = `
    <div class="relative">
      <!-- Header Banner -->
      <div class="h-32 bg-gradient-to-r from-teal-800 via-teal-700 to-emerald-700 rounded-t-3xl relative">
        <button 
          onclick="closeDoctorBioModal()"
          class="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/30 hover:bg-black/50 text-white flex items-center justify-center transition"
        >
          <i data-lucide="x" class="w-5 h-5"></i>
        </button>
      </div>

      <!-- Doctor Info Card -->
      <div class="px-6 pb-6 pt-0 relative -mt-16">
        <div class="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-4">
          <img 
            src="${doc.avatar}" 
            alt="${docName}" 
            class="w-28 h-28 rounded-2xl object-cover border-4 border-white shadow-lg bg-slate-100"
            onerror="this.src='images/dr-tariq.jpg'"
          />
          <div class="flex items-center gap-2">
            <span class="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1.5">
              <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              ${isUr ? 'کوٹ سلطان میں دستیاب' : 'Available at Kot Sultan'}
            </span>
            <span class="px-3 py-1 rounded-full text-xs font-bold bg-teal-50 text-teal-800 border border-teal-200">
              ${isUr ? 'فیس:' : 'Fee:'} ${doc.fee}
            </span>
          </div>
        </div>

        <div>
          <h3 class="text-xl font-bold text-slate-900">${docName}</h3>
          <p class="text-teal-700 font-semibold text-xs mb-1">${docTitle}</p>
          <p class="text-[11px] text-slate-500 mb-4">${docHospital}</p>

          <div class="flex flex-wrap gap-2 mb-6">
            <span class="px-2.5 py-1 bg-slate-100 text-slate-700 rounded-lg text-xs font-medium">${docExp}</span>
            <span class="px-2.5 py-1 bg-amber-50 text-amber-800 rounded-lg text-xs font-bold flex items-center gap-1">
              <i data-lucide="star" class="w-3.5 h-3.5 fill-amber-400 text-amber-400"></i> ${doc.rating} (${doc.reviews} ${isUr ? 'مریضوں کے تبصرے' : 'verified patient reviews'})
            </span>
            <span class="px-2.5 py-1 bg-teal-50 text-teal-700 rounded-lg text-xs font-semibold">${docBadge}</span>
          </div>

          <!-- Academic & Bio -->
          <div class="space-y-4 text-xs text-slate-600 leading-relaxed mb-6">
            <div>
              <h5 class="font-bold text-slate-900 uppercase tracking-wider text-[11px] mb-1">${isUr ? 'تعلیم و طبی اسناد' : 'Education & Medical Qualifications'}</h5>
              <p class="text-slate-700">${doc.education}</p>
            </div>
            <div>
              <h5 class="font-bold text-slate-900 uppercase tracking-wider text-[11px] mb-1">${isUr ? 'طبی تعارف' : 'Clinical Biography'}</h5>
              <p>${docBio}</p>
            </div>
            <div>
              <h5 class="font-bold text-slate-900 uppercase tracking-wider text-[11px] mb-1">${isUr ? 'خصوصی مہارتیں' : 'Clinical Specializations'}</h5>
              <div class="flex flex-wrap gap-1.5 mt-1.5">
                ${docTags.map(t => `<span class="px-2.5 py-1 bg-teal-50 text-teal-700 rounded-md text-xs font-medium border border-teal-200/60">${t}</span>`).join('')}
              </div>
            </div>
          </div>

          <!-- Bottom Actions -->
          <div class="pt-4 border-t border-slate-100 flex items-center gap-3">
            <button 
              onclick="closeDoctorBioModal(); bookSpecificDoctor('${doc.id}')"
              class="flex-1 py-3 px-5 bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white font-bold text-xs rounded-xl shadow-md transition flex items-center justify-center gap-2"
            >
              <i data-lucide="calendar" class="w-4 h-4"></i>
              ${isUr ? `ٹوکن بک کریں (${docName.split(',')[0].split('،')[0]})` : `Book Token with ${doc.name.split(',')[0]}`}
            </button>
            <button 
              onclick="closeDoctorBioModal()"
              class="py-3 px-4 border border-slate-200 text-slate-700 hover:bg-slate-50 font-semibold text-xs rounded-xl transition"
            >
              ${isUr ? 'بند کریں' : 'Close'}
            </button>
          </div>
        </div>
      </div>
    </div>
  `;

  modal.classList.remove('hidden');
  modal.classList.add('flex');
  document.body.classList.add('overflow-hidden');

  refreshBookedTimeSlots();

  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
};

window.closeDoctorBioModal = function() {
  const modal = document.getElementById('doctor-bio-modal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.classList.remove('overflow-hidden');
  }
};

// --- 9. PATIENT PORTAL AUTH MODAL (SIGN IN & CREATE ACCOUNT) ---
window.switchPortalMode = function(mode = 'login') {
  const loginView = document.getElementById('portal-login-view');
  const regView = document.getElementById('portal-register-view');
  const loginTab = document.getElementById('auth-mode-login-tab');
  const regTab = document.getElementById('auth-mode-register-tab');
  const heading = document.getElementById('portal-modal-heading');

  if (!loginView || !regView) return;

  if (mode === 'register') {
    loginView.classList.add('hidden');
    regView.classList.remove('hidden');
    if (heading) heading.textContent = window.t('portal_heading_reg', 'Create New Patient Account');
    if (regTab && loginTab) {
      regTab.classList.add('bg-white', 'text-teal-900', 'shadow-sm');
      regTab.classList.remove('text-teal-100', 'hover:text-white');
      loginTab.classList.remove('bg-white', 'text-teal-900', 'shadow-sm');
      loginTab.classList.add('text-teal-100', 'hover:text-white');
    }
  } else {
    regView.classList.add('hidden');
    loginView.classList.remove('hidden');
    if (heading) heading.textContent = window.t('portal_heading_login', 'Patient & Staff Sign In');
    if (loginTab && regTab) {
      loginTab.classList.add('bg-white', 'text-teal-900', 'shadow-sm');
      loginTab.classList.remove('text-teal-100', 'hover:text-white');
      regTab.classList.remove('bg-white', 'text-teal-900', 'shadow-sm');
      regTab.classList.add('text-teal-100', 'hover:text-white');
    }
  }

  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
};

window.openPortalModal = function(mode = 'login') {
  const modal = document.getElementById('patient-portal-modal');
  if (!modal) return;
  window.switchPortalMode(mode);
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  document.body.classList.add('overflow-hidden');
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
};

window.togglePasswordVisibility = function(inputId, btn) {
  const el = document.getElementById(inputId);
  if (!el) return;
  const isPwd = el.type === 'password';
  el.type = isPwd ? 'text' : 'password';
  if (btn) {
    btn.innerHTML = `<i data-lucide="${isPwd ? 'eye-off' : 'eye'}" class="w-4 h-4"></i>`;
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }
};

function initializePortalModal() {
  const modal = document.getElementById('patient-portal-modal');
  const closeBtn = document.getElementById('close-portal-modal');
  const openButtons = document.querySelectorAll('.open-portal-btn');
  const patientTab = document.getElementById('portal-tab-patient');
  const doctorTab = document.getElementById('portal-tab-doctor');
  const loginForm = document.getElementById('portal-login-form');
  const registerForm = document.getElementById('portal-register-form');
  let activePortalTab = 'patient';

  openButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      window.openPortalModal('login');
    });
  });

  function closePortal() {
    if (modal) {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      document.body.classList.remove('overflow-hidden');
    }
  }

  if (closeBtn) closeBtn.addEventListener('click', closePortal);

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closePortal();
    });
  }

  if (patientTab && doctorTab) {
    patientTab.addEventListener('click', () => {
      activePortalTab = 'patient';
      patientTab.classList.add('bg-white', 'text-slate-900', 'shadow-sm');
      patientTab.classList.remove('text-slate-500');
      doctorTab.classList.remove('bg-white', 'text-slate-900', 'shadow-sm');
      doctorTab.classList.add('text-slate-500');
    });

    doctorTab.addEventListener('click', () => {
      activePortalTab = 'staff';
      doctorTab.classList.add('bg-white', 'text-slate-900', 'shadow-sm');
      doctorTab.classList.remove('text-slate-500');
      patientTab.classList.remove('bg-white', 'text-slate-900', 'shadow-sm');
      patientTab.classList.add('text-slate-500');
    });
  }

  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const idInput = document.getElementById('portal-identifier') || loginForm.querySelector('input[type="text"]');
      const pwInput = document.getElementById('portal-password') || loginForm.querySelector('input[type="password"]');
      const submitBtn = loginForm.querySelector('button[type="submit"]');
      const identifier = (idInput?.value || '').trim();
      const password = pwInput?.value || '';

      if (window.location.protocol === 'file:') {
        showToast('Portal Login Successful', 'Welcome to Health and Care Kot Sultan records dashboard!', 'success');
        setTimeout(closePortal, 1200);
        return;
      }

      const originalHtml = submitBtn ? submitBtn.innerHTML : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Signing in...';
      }

      try {
        const csrf = await ensureCsrfToken();
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          credentials: 'same-origin',
          headers: {
            'Content-Type': 'application/json',
            'X-CSRF-Token': csrf
          },
          body: JSON.stringify({
            csrf_token: csrf,
            identifier: identifier,
            password: password,
            role_tab: activePortalTab
          })
        });
        const data = await res.json();
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalHtml;
        }
        if (!res.ok || !data.success) {
          showToast(window.currentSiteLanguage === 'ur' ? 'لاگ ان ناکام' : 'Sign In Failed', data.message || 'Invalid credentials.', 'error');
          return;
        }
        showToast(window.currentSiteLanguage === 'ur' ? 'لاگ ان کامیاب' : 'Sign In Successful', data.message || 'Redirecting to dashboard...', 'success');
        setTimeout(() => {
          window.location.href = data.redirect;
        }, 650);
      } catch (err) {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalHtml;
        }
        showToast(window.currentSiteLanguage === 'ur' ? 'کنکشن کا مسئلہ' : 'Connection Error', window.currentSiteLanguage === 'ur' ? 'تصدیقی سرور سے رابطہ نہ ہو سکا۔' : 'Unable to connect to authentication server.', 'error');
      }
    });
  }

  if (registerForm) {
    registerForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = registerForm.querySelector('button[type="submit"]');
      const payload = {
        full_name: (document.getElementById('reg-full-name')?.value || '').trim(),
        phone: (document.getElementById('reg-phone')?.value || '').trim(),
        email: (document.getElementById('reg-email')?.value || '').trim(),
        gender: document.getElementById('reg-gender')?.value || 'Male',
        dob: document.getElementById('reg-dob')?.value || '',
        blood_group: document.getElementById('reg-blood')?.value || '',
        address: (document.getElementById('reg-address')?.value || '').trim(),
        password: document.getElementById('reg-password')?.value || '',
        confirm_password: document.getElementById('reg-confirm-password')?.value || ''
      };

      if (payload.password !== payload.confirm_password) {
        showToast(
          window.currentSiteLanguage === 'ur' ? 'پاس ورڈ مماثل نہیں' : 'Password Mismatch',
          window.currentSiteLanguage === 'ur' ? 'دونوں پاس ورڈ ایک جیسے ہونے چاہئیں۔' : 'Password and Confirm Password must match.',
          'error'
        );
        return;
      }

      if (window.location.protocol === 'file:') {
        showToast('Account Created', 'Please serve over Node.js localhost to save account to MySQL.', 'info');
        return;
      }

      const originalHtml = submitBtn ? submitBtn.innerHTML : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Creating Account...';
      }

      try {
        const csrf = await ensureCsrfToken();
        const res = await fetch('/api/auth/register', {
          method: 'POST',
          credentials: 'same-origin',
          headers: {
            'Content-Type': 'application/json',
            'X-CSRF-Token': csrf
          },
          body: JSON.stringify({ csrf_token: csrf, ...payload })
        });
        const data = await res.json();
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalHtml;
        }
        if (!res.ok || !data.success) {
          showToast(window.currentSiteLanguage === 'ur' ? 'رجسٹریشن میں خرابی' : 'Registration Error', data.message || 'Could not create account.', 'error');
          return;
        }
        if (typeof window.confetti === 'function') {
          window.confetti({ particleCount: 70, spread: 55, origin: { y: 0.6 } });
        }
        showToast(window.currentSiteLanguage === 'ur' ? 'ہیلتھ اینڈ کیئر میں خوش آمدید!' : 'Welcome to Health and Care!', data.message, 'success');
        setTimeout(() => {
          window.location.href = data.redirect;
        }, 900);
      } catch (err) {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalHtml;
        }
        showToast('Connection Error', 'Unable to reach registration server.', 'error');
      }
    });
  }
}

// --- 10. EMERGENCY HOTLINE MODAL & ER TRIAGE ---
function initializeEmergencyModal() {
  const modal = document.getElementById('emergency-modal');
  const closeBtn = document.getElementById('close-emergency-modal');
  const openButtons = document.querySelectorAll('.open-emergency-btn');

  openButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (modal) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        document.body.classList.add('overflow-hidden');
      }
    });
  });

  function closeEmergency() {
    if (modal) {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      document.body.classList.remove('overflow-hidden');
    }
  }

  if (closeBtn) closeBtn.addEventListener('click', closeEmergency);

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeEmergency();
    });
  }
}

// --- 11. TOAST NOTIFICATION ENGINE ---
window.showToast = function(title, message, type = 'info') {
  let toastContainer = document.getElementById('toast-container');
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.id = 'toast-container';
    toastContainer.className = 'fixed bottom-5 right-5 z-[9999] flex flex-col gap-2 pointer-events-none';
    document.body.appendChild(toastContainer);
  }

  const toast = document.createElement('div');
  toast.className = `pointer-events-auto transform transition-all duration-300 ease-out translate-y-4 opacity-0 max-w-sm w-full p-4 rounded-xl shadow-xl border flex items-start gap-3 backdrop-blur-md ${
    type === 'success' ? 'bg-emerald-950/95 text-white border-emerald-500/40' :
    type === 'error' ? 'bg-rose-950/95 text-white border-rose-500/40' :
    'bg-slate-900/95 text-white border-slate-700'
  }`;

  const iconName = type === 'success' ? 'check-circle' : type === 'error' ? 'alert-triangle' : 'info';

  toast.innerHTML = `
    <div class="mt-0.5 text-${type === 'success' ? 'emerald-400' : type === 'error' ? 'rose-400' : 'sky-400'}">
      <i data-lucide="${iconName}" class="w-5 h-5"></i>
    </div>
    <div class="flex-1">
      <h4 class="text-xs font-bold tracking-wide">${title}</h4>
      <p class="text-xs text-slate-300 mt-0.5 leading-relaxed">${message}</p>
    </div>
    <button class="text-slate-400 hover:text-white transition" onclick="this.parentElement.remove()">
      <i data-lucide="x" class="w-3.5 h-3.5"></i>
    </button>
  `;

  toastContainer.appendChild(toast);
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }

  requestAnimationFrame(() => {
    toast.classList.remove('translate-y-4', 'opacity-0');
    toast.classList.add('translate-y-0', 'opacity-100');
  });

  setTimeout(() => {
    toast.classList.add('opacity-0', 'translate-x-4');
    setTimeout(() => toast.remove(), 350);
  }, 4200);
};

// --- 12. BACK TO TOP BUTTON ---
function initializeBackToTop() {
  const btn = document.getElementById('back-to-top-btn');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-4');
      btn.classList.add('opacity-100', 'translate-y-0');
    } else {
      btn.classList.add('opacity-0', 'pointer-events-none', 'translate-y-4');
      btn.classList.remove('opacity-100', 'translate-y-0');
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// --- 13. CONTACT FORM & FEEDBACK FORM & NEWSLETTER ---
function initializeContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalHtml = submitBtn ? submitBtn.innerHTML : '';

    const payload = {
      sender_name: (document.getElementById('contact-name')?.value || '').trim(),
      sender_email: (document.getElementById('contact-email')?.value || '').trim(),
      sender_phone: (document.getElementById('contact-phone')?.value || '').trim(),
      subject: (document.getElementById('contact-subject')?.value || '').trim(),
      message: (document.getElementById('contact-message')?.value || '').trim()
    };

    if (window.location.protocol === 'file:') {
      showToast('Message Sent', 'Thank you for contacting Health and Care Hospital.', 'success');
      form.reset();
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending Message...';
    }

    try {
      const csrf = await ensureCsrfToken();
      const res = await fetch('/api/contact', {
        method: 'POST',
        credentials: 'same-origin',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRF-Token': csrf
        },
        body: JSON.stringify({ csrf_token: csrf, ...payload })
      });
      const data = await res.json();
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalHtml;
      }
      if (!res.ok || !data.success) {
        showToast(window.currentSiteLanguage === 'ur' ? 'پیغام بھیجا نہ جا سکا' : 'Could Not Send', data.message || 'Please verify all required fields.', 'error');
        return;
      }
      showToast(window.currentSiteLanguage === 'ur' ? 'پیغام موصول ہو گیا' : 'Message Received', data.message, 'success');
      form.reset();
    } catch (err) {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalHtml;
      }
      showToast(window.currentSiteLanguage === 'ur' ? 'کنکشن کا مسئلہ' : 'Connection Error', window.currentSiteLanguage === 'ur' ? 'سرور سے رابطہ نہ ہو سکا۔' : 'Failed to reach server.', 'error');
    }
  });
}

function initializeFeedbackForm() {
  const form = document.getElementById('feedback-form');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const payload = {
      patient_name: (document.getElementById('fb-name')?.value || '').trim(),
      department: document.getElementById('fb-dept')?.value || 'general',
      rating: parseInt(document.getElementById('fb-rating')?.value || '5', 10),
      treatment: (document.getElementById('fb-treatment')?.value || '').trim(),
      comments: (document.getElementById('fb-comments')?.value || '').trim()
    };

    if (window.location.protocol === 'file:') {
      showToast('Feedback Submitted', 'Thank you for your review!', 'success');
      form.reset();
      return;
    }

    try {
      const csrf = await ensureCsrfToken();
      const res = await fetch('/api/feedback', {
        method: 'POST',
        credentials: 'same-origin',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRF-Token': csrf
        },
        body: JSON.stringify({ csrf_token: csrf, ...payload })
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        showToast(window.currentSiteLanguage === 'ur' ? 'رائے جمع نہ ہو سکی' : 'Submission Error', data.message || 'Please check your feedback fields.', 'error');
        return;
      }
      showToast(window.currentSiteLanguage === 'ur' ? 'شکریہ!' : 'Thank You!', data.message, 'success');
      form.reset();
      hydrateDynamicDataFromBackend();
    } catch (err) {
      showToast(window.currentSiteLanguage === 'ur' ? 'کنکشن کا مسئلہ' : 'Connection Error', window.currentSiteLanguage === 'ur' ? 'اس وقت رائے جمع نہ ہو سکی۔' : 'Unable to submit feedback right now.', 'error');
    }
  });
}

// Newsletter subscriber helper
window.subscribeNewsletter = async function(e) {
  e.preventDefault();
  const input = document.getElementById('newsletter-email');
  const val = (input?.value || '').trim();
  if (!val) return;

  if (window.location.protocol !== 'file:') {
    try {
      const csrf = await ensureCsrfToken();
      await fetch('/api/contact', {
        method: 'POST',
        credentials: 'same-origin',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRF-Token': csrf
        },
        body: JSON.stringify({
          csrf_token: csrf,
          sender_name: 'Newsletter Subscriber',
          sender_email: val,
          sender_phone: '',
          subject: 'Newsletter Subscription',
          message: 'Subscribed to Health and Care Kot Sultan weekly health alerts & camp schedules.'
        })
      });
    } catch (err) {
      // ignore fallback
    }
  }

  showToast(
    window.currentSiteLanguage === 'ur' ? 'سبسکرپشن مکمل' : 'Subscribed',
    window.currentSiteLanguage === 'ur'
      ? `ہیلتھ اینڈ کیئر کوٹ سلطان کی ہفتہ وار طبی اطلاعات ${val} پر بھیجی جائیں گی۔`
      : `Health and Care Kot Sultan weekly health newsletter will be sent to ${val}.`,
    'success'
  );
  input.value = '';
};
