/**
 * Health and Care Platform — Kot Sultan, Layyah
 * Centralized Bilingual Dictionary (English & Pakistani Urdu Nastaleeq) & RTL Engine
 */

const TRANSLATIONS = {
  en: {
    // Language dropdown
    lang_btn: "Language",
    lang_en: "English",
    lang_ur: "اردو (نستعلیق)",

    // Top ticker
    top_ticker_status: "Kot Sultan Emergency & Trauma Bay: Open 24/7",
    top_ticker_address: "Main Indus Highway, Kot Sultan, Layyah",
    top_ticker_emergency: "Emergency Hotline: (0606) 820122",
    top_ticker_portal: "Patient Portal",

    // Navbar & Mobile Drawer
    brand_name: "Health and Care",
    brand_hospital: "Hospital",
    brand_sub: "Kot Sultan, District Layyah",
    nav_home: "Home",
    nav_services: "Services",
    nav_doctors: "Doctors",
    nav_triage: "Symptom Triage",
    nav_why_us: "Why Choose Us",
    nav_health_tools: "Health Tools",
    nav_testimonials: "Patient Stories",
    nav_insights: "Health Tips",
    nav_about: "About Us",
    nav_contact: "Contact",
    nav_book: "Book Appointment",
    nav_dashboard: "Dashboard",
    nav_logout: "Logout",
    btn_signin: "Sign In",
    btn_register: "Create Account",
    btn_emergency: "Emergency Care",
    btn_book_appointment: "Book Appointment",

    mobile_nav_title: "Health and Care",
    mobile_services: "Hospital Services",
    mobile_doctors: "Pakistani Specialists",
    mobile_triage: "Symptom Checker",
    mobile_why_us: "Why Choose Us",
    mobile_health_tools: "BMI & Health Assessor",
    mobile_testimonials: "Patient Testimonials",
    mobile_insights: "Health Tips Blog",
    mobile_book_token: "Book Appointment Token",
    mobile_emergency_btn: "Emergency: (0606) 820122",

    // Hero Section
    hero_badge: "Premier Healthcare Facility in Kot Sultan, Layyah",
    hero_rating: "4.95 Rating",
    hero_title_1: "Compassionate Care Meets",
    hero_title_2: "Health and Care.",
    hero_desc: "Bringing Pakistan's top-tier board-certified specialists to Kot Sultan, District Layyah. Experience 24/7 emergency response, modern diagnostic lab, ultrasound, digital X-ray, and compassionate clinical treatments under one roof.",
    hero_btn_reserve: "Book Appointment Token",
    hero_btn_ai_triage: "Interactive Symptom Checker",
    hero_treated_num: "15,000+ Treated",
    hero_treated_sub: "Patients Across Layyah & Kot Sultan",
    hero_pmdc_title: "PMDC & FCPS Verified",
    hero_pmdc_sub: "Pakistani Medical Specialists",
    hero_phc_title: "PHC Licensed",
    hero_phc_sub: "Punjab Healthcare Commission",
    hero_doc_fellow: "KEMU & CPSP Fellow",
    hero_doc_name: "Prof. Dr. Muhammad Tariq",
    hero_doc_role: "Head of Cardiology, Health and Care, Kot Sultan",
    hero_float1_title: "Kot Sultan OPD Open",
    hero_float1_sub: "OPD Tokens: Available Today",
    hero_float2_title: "Emergency & ICU Bay",
    hero_float2_sub: "24/7 Ready in Kot Sultan",

    // Quick Booking Widget
    qb_badge: "Health and Care OPD Booking",
    qb_loc: "• Kot Sultan, Layyah",
    qb_heading: "Find & Reserve Your Doctor's Token",
    qb_mode_clinic: "Hospital OPD (Kot Sultan)",
    qb_mode_tele: "Online Video Consultation",
    qb_dept_label: "1. Department",
    qb_doctor_label: "2. Specialist / Doctor",
    qb_date_label: "3. Preferred Date",
    qb_submit_btn: "Check Availability",
    qb_book_now: "Book Token Now",
    qb_dept_all: "All Specialties (Kot Sultan)",
    qb_dept_cardio: "Cardiology & Heart Care",
    qb_dept_neuro: "Neurosurgery & Spine",
    qb_dept_peds: "Pediatrics (Child Specialist)",
    qb_dept_ortho: "Orthopedics & Bone Fractures",
    qb_dept_derma: "Dermatology (Skin & Laser)",
    qb_dept_general: "Internal Medicine & Diabetes",
    qb_trust_1: "Instant OPD token generation with SMS confirmation",
    qb_trust_2: "Punjab Healthcare Commission Licensed",
    qb_trust_3: "Sehat Sahulat Card / Cashless Assistance",

    // Core Services
    services_badge: "Healthcare in Kot Sultan, Layyah",
    services_title: "Comprehensive Medical & Surgical Services",
    services_desc: "Equipped with modern ultrasound, computerized digital lab, 24/7 pharmacy, and state-of-the-art operating theaters on Indus Highway, Kot Sultan.",
    srv1_tag: "Digital Clinic",
    srv1_title: "Online Telehealth Consults",
    srv1_desc: "Consult experienced doctors directly from your home in Kot Sultan, Karor, or Fatehpur via video call. Instant digital prescriptions sent to your phone.",
    srv1_li1: "Saves long travel to Multan or Lahore",
    srv1_li2: "Direct e-Prescription sent via WhatsApp",
    srv1_li3: "Follow-up reviews included",
    srv1_btn: "Consult Doctor Online",

    srv2_tag: "Certified Diagnostic Lab",
    srv2_title: "Computerized Lab & Ultrasound",
    srv2_desc: "Fully automated hematology and chemistry analyzers, high-resolution Color Doppler Ultrasound, Digital X-Ray, and reliable same-day test reports.",
    srv2_li1: "Automated blood, liver & kidney panels",
    srv2_li2: "High-definition Color Doppler Ultrasound",
    srv2_li3: "ISO-certified quality standards",
    srv2_btn: "Book Lab Test",

    srv3_tag: "Heart Health Center",
    srv3_title: "Cardiology & Emergency ECG",
    srv3_desc: "Under the supervision of Prof. Dr. Muhammad Tariq. Comprehensive 12-lead ECG, 2D Echocardiography, hypertension management, and heart attack triage.",
    srv3_li1: "Immediate cardiac trauma stabilization",
    srv3_li2: "Cardiac ultrasound & color flow imaging",
    srv3_li3: "Heart attack early prevention protocols",
    srv3_btn: "Book Heart Specialist",

    srv4_tag: "Brain & Spine Center",
    srv4_title: "Neurosurgery & Spine Care",
    srv4_desc: "Under Dr. Asif Ali. Modern clinical solutions for sciatica, spinal disc slips, persistent migraines, head injuries, and neurological stroke care.",
    srv4_li1: "Endoscopic disc treatment guidance",
    srv4_li2: "Stroke & paralysis rehabilitation",
    srv4_li3: "Chronic migraine pain relief",
    srv4_btn: "Book Neuro Consult",

    srv5_tag: "Bone & Joint Care",
    srv5_title: "Orthopedics & Fracture Care",
    srv5_desc: "Supervised by Prof. Dr. Yasmin Rashid (FRCOG, FCPS). 24/7 surgical trauma management, fracture reduction, knee joint arthritis therapy, and rehabilitation.",
    srv5_li1: "Emergency plaster & bone pinning",
    srv5_li2: "Knee & hip arthritis management",
    srv5_li3: "Physical therapy department",
    srv5_btn: "Book Orthopedic Slot",

    srv6_tag: "Mother & Child Care",
    srv6_title: "Pediatrics & Child Care",
    srv6_desc: "Led by Dr. Ayesha Siddiqa (FCPS). Specialized infant nursery, phototherapy for newborn jaundice, childhood vaccinations, and pediatric pneumonia care.",
    srv6_li1: "Newborn phototherapy & incubator care",
    srv6_li2: "Routine EPI vaccination schedule",
    srv6_li3: "Child growth and nutrition tracking",
    srv6_btn: "Book Child Specialist",

    // AI Symptom Checker
    triage_badge: "Health and Care Triage System",
    triage_title: "Not sure which doctor to visit? Check symptoms instantly.",
    triage_desc: "Our clinical triage system helps families in Kot Sultan and Layyah quickly match symptoms with the right specialist, urgency tier, and immediate guidance.",
    triage_emergency_notice: "Emergency Notice: If someone is suffering severe chest pain, road trauma, or sudden unconsciousness, bring them immediately to our 24/7 Emergency Center in Kot Sultan or dial (0606) 820122 or Rescue 1122.",
    triage_input_label: "Describe Your Symptoms to the AI Doctor:",
    triage_offline_badge: "100% Offline AI Triage",
    triage_placeholder: "Type your symptoms here in your own words (e.g. 'I am feeling chest pressure and breathlessness since morning', or 'My child has 103 fever with shivering and vomiting')...",
    triage_btn_analyze: "Analyze My Symptoms with AI",
    triage_btn_clear: "Clear Input",
    triage_chips_label: "Or click a common symptom to test AI analysis:",
    triage_chip_1: "Heart & Chest Pain",
    triage_chip_2: "Migraine & Headache",
    triage_chip_3: "High Fever & Shivering (Typhoid/Malaria)",
    triage_chip_4: "Knee Fracture & Joint Pain",
    triage_chip_5: "Child Cough & Fast Breathing",
    triage_chip_6: "Skin Allergy & Rash",
    triage_chip_7: "Sugar & Diabetes Symptoms",
    triage_empty_title: "Enter your symptoms above or click an example.",
    triage_empty_desc: "The AI engine will analyze symptoms, evaluate risk level, and recommend the best doctor at Kot Sultan.",

    // Doctors Section
    doctors_badge: "Our Specialist Medical Faculty",
    doctors_title: "Consult With Renowned Pakistani Specialists",
    doctors_desc: "Every consultant at Health and Care Kot Sultan holds prestigious FCPS / FRCS qualifications and extensive teaching hospital experience.",
    tab_all: "All Specialists",
    tab_cardiology: "Cardiology",
    tab_neurology: "Neurosurgery",
    tab_pediatrics: "Pediatrics",
    tab_orthopedics: "Orthopedics",
    tab_dermatology: "Dermatology",
    tab_general: "General Medicine",
    srv_cardio_title: "Cardiology & ECG",
    srv_neuro_title: "Neurosurgery & Spine",
    srv_ortho_title: "Orthopedics & Fracture",
    srv_peds_title: "Pediatric Nursery",
    stat_4_val: "< 5 min",
    doc_tariq_short: "Prof. Dr. Muhammad Tariq",
    doc_faisal_short: "Dr. Faisal Sultan",
    doc_ayesha_short: "Dr. Ayesha Siddiqa",
    reg_full_page: "Full Page",
    doc_banner_title: "Need help selecting the right doctor in Kot Sultan?",
    doc_banner_desc: "Our patient help desk is available to assist you with token timings, fee schedules, and specialist availability.",

    // Why Choose Us
    why_badge: "The Health and Care Standard",
    why_title: "Modern Medical Facility in Kot Sultan, District Layyah",
    why_desc: "Providing high-standard healthcare locally so residents of Kot Sultan, Karor Lal Esan, and Layyah do not have to endure arduous travel for specialty treatments.",
    why_b1_tag: "Accredited Clinical Excellence",
    why_b1_title: "PHC Licensed Hospital with Modern Operating Theaters",
    why_b1_desc: "Our hospital features laminar air flow modular operating theaters, clean sterilization units, and dedicated surgical wards compliant with Punjab Healthcare Commission standards.",
    why_b1_s1: "Emergency, Labor & Delivery Bay",
    why_b1_s2: "Qualified PMDC Consultants",
    why_b2_tag: "Modern Diagnostic Lab",
    why_b2_title: "Same-Day Computerized Test Reports",
    why_b2_desc: "Automated biochemistry, CBC, hepatitis screening, dengue NS1, lipid profiles, and digital X-rays delivered promptly with SMS alerts.",
    why_b2_foot: "Accurate & Reliable Reports",
    why_b3_tag: "Patient-Friendly Care",
    why_b3_title: "Affordable Fees & Sehat Card Desk",
    why_b3_desc: "Nominal OPD fees (Rs. 1,200 - 2,000) with subsidized care packages for deserving families and Sehat Sahulat assistance desk.",
    why_b3_foot: "Compassionate Community Care",
    why_b4_tag: "Ambulance Service",
    why_b4_title: "Equipped Mobile Ambulance",
    why_b4_desc: "24/7 ambulance service with oxygen support, emergency medication, and trained paramedic staff covering Kot Sultan and surrounding villages.",
    why_b4_foot: "Call: (0606) 820122",
    why_b5_tag: "Prime Accessible Location",
    why_b5_title: "Centrally Located on Main Indus Highway, Kot Sultan",
    why_b5_desc: "Easy road access from Layyah city, Karor Lal Esan, Fatehpur, and Chowk Azam with ample parking, wheelchair ramps, and 24-hour backup solar generator power.",
    why_b5_btn: "Get Directions & Visit",
    stat_1_lbl: "Patients Treated",
    stat_2_lbl: "Patient Satisfaction",
    stat_3_lbl: "Emergency & Lab",
    stat_4_lbl: "Emergency Triage",

    // BMI Calculator
    bmi_badge: "Health Checkup Tools",
    bmi_title: "Check Your BMI & Health Risk Score",
    bmi_desc: "Diabetes, hypertension, and uric acid are prevalent in our region. Calculate your Body Mass Index (BMI) to understand your cardiovascular and metabolic health risk.",
    bmi_perk_1: "Instant Calculation",
    bmi_perk_2: "Free & Confidential",
    bmi_lbl_height: "Height (cm)",
    bmi_lbl_weight: "Weight (kg)",
    bmi_lbl_age: "Age",
    bmi_btn_calc: "Calculate Health Risk & BMI",

    // Patient Stories & Feedback
    stories_badge: "Real Patient Journeys",
    stories_title: "Patient Stories from Kot Sultan & District Layyah",
    stories_desc: "Read authentic feedback from families who received clinical care at Health and Care Hospital.",
    stories_tab_all: "All Reviews",
    stories_tab_tele: "Telehealth",
    fb_banner_title: "Share Your Experience at Health and Care",
    fb_banner_desc: "Your feedback helps families across Kot Sultan & District Layyah choose trusted care.",
    fb_toggle_btn: "Write Patient Feedback",
    fb_lbl_name: "Your Name *",
    fb_ph_name: "e.g. Muhammad Tariq",
    fb_lbl_dept: "Department",
    fb_lbl_treatment: "Treatment Received",
    fb_ph_treatment: "e.g. OPD Checkup",
    fb_lbl_rating: "Rating",
    fb_ph_comments: "Share your experience with our doctors and staff...",
    fb_submit_btn: "Submit Feedback",

    // Health Plans
    plans_badge: "Preventive Care Packages",
    plans_title: "Transparent Clinical Care Tiers",
    plans_desc: "Comprehensive health coverage for individuals and families in Kot Sultan and Layyah.",
    plan1_title: "Essential Wellness",
    plan1_desc: "Designed for individuals seeking regular preventive checkups.",
    plan_per_month: "/ month",
    plan1_li1: "2 Free OPD Specialist consultations",
    plan1_li2: "Complete Blood Count (CBC) & Sugar test",
    plan1_li3: "15% discount on hospital pharmacy",
    plan1_li4: "Free blood pressure & ECG screening",
    plan1_btn: "Select Essential Package",

    plan2_badge: "Recommended Family Plan",
    plan2_title: "Family Complete Care",
    plan2_desc: "Complete coverage for up to 6 family members.",
    plan2_li1: "Unlimited Emergency triage visits",
    plan2_li2: "Free Child immunization & growth checkups",
    plan2_li3: "25% discount on all ultrasound & lab tests",
    plan2_li4: "Priority doctor consultation tokens",
    plan2_li5: "Free local ambulance transport within Kot Sultan",
    plan2_btn: "Enroll Family Package",

    plan3_title: "Executive Diabetes & Heart Care",
    plan3_desc: "Comprehensive chronic disease protocol for elderly parents.",
    plan3_li1: "Monthly HbA1c, Kidney Function & Lipid Profile",
    plan3_li2: "24/7 on-call senior medical officer access",
    plan3_li3: "Echocardiography & Color Doppler once per year",
    plan3_li4: "Private air-conditioned inpatient room priority",
    plan3_btn: "Select Executive Plan",

    // Health Blog / Insights
    tips_badge: "Health Awareness",
    tips_title: "Clinical Health Tips for Layyah & Punjab",
    tips_sub: "Curated by Health and Care Medical Faculty",
    blog1_cat: "Cardiology",
    blog1_read: "• 5 min read",
    blog1_title: "Early Warning Signs of Heart Disease & Dietary Habits in Southern Punjab",
    blog1_desc: "High ghee consumption, smoking, and sedentary routines increase cardiac risk. Learn how subtle breathlessness on stairs indicates underlying coronary blockage.",
    blog1_dept: "Cardiology Dept",
    blog2_cat: "Internal Medicine",
    blog2_read: "• 6 min read",
    blog2_title: "Preventing Seasonal Dengue, Typhoid & Diabetes Complications",
    blog2_desc: "Practical steps on clean water sanitation, mosquito avoidance, and keeping HbA1c below 7.0 to prevent kidney and nerve damage.",
    blog2_dept: "Medicine & ID Dept",
    blog3_cat: "Pediatrics",
    blog3_read: "• 4 min read",
    blog3_title: "Child Immunization (EPI) & Winter Pneumonia Protection",
    blog3_desc: "Essential vaccines every mother in Kot Sultan and Layyah should ensure for their infant, and how to spot early fast breathing in pneumonia.",
    blog3_dept: "Pediatrics Dept",

    // Contact Us Section
    contact_badge: "Get In Touch",
    contact_title: "Contact Health and Care Hospital",
    contact_desc: "Have questions regarding OPD timings, diagnostic lab charges, specialist availability, or Sehat Sahulat assistance in Kot Sultan? Send a message directly to our hospital administration desk.",
    contact_campus_lbl: "Hospital Campus",
    contact_campus_val: "Main Indus Highway, Kot Sultan, District Layyah",
    contact_desk_lbl: "Emergency & Help Desk",
    contact_form_title: "Send Us a Message",
    contact_form_sub: "Our administration team reviews and responds to all inquiries promptly.",
    contact_lbl_name: "Your Full Name *",
    contact_ph_name: "e.g. Muhammad Bilal",
    contact_lbl_email: "Email Address *",
    contact_ph_email: "e.g. bilal@example.com",
    contact_lbl_phone: "Phone Number",
    contact_ph_phone: "e.g. 0300-1234567",
    contact_lbl_subject: "Subject *",
    contact_ph_subject: "e.g. OPD Timing / Lab Inquiry",
    contact_lbl_msg: "Message *",
    contact_ph_msg: "Write your question or message...",
    contact_btn_send: "Send Message to Hospital Desk",

    // Footer
    footer_desc: "Health and Care is a premier hospital and diagnostic complex in Kot Sultan, District Layyah, dedicated to bringing experienced Pakistani medical specialists and emergency services to your doorstep.",
    footer_phc_badge: "PHC Licensed",
    footer_pmdc_badge: "PMDC Verified Doctors",
    footer_iso_badge: "ISO 9001:2025 Lab",
    footer_depts: "Clinical Centers",
    footer_quick_links: "Hospital Resources",
    footer_ambulance_link: "24/7 Ambulance Fleet",
    footer_contact_title: "Hospital Location & Emergency",
    footer_open_247: "Open 24/7",
    footer_addr: "Main Indus Highway, Kot Sultan, District Layyah, Punjab, Pakistan",
    footer_em_phone: "Emergency Dispatch: (0606) 820122 / 0300-1234567",
    footer_rescue: "Rescue 1122 Connected • 24/7 Pharmacy on Premises",
    footer_news_title: "Subscribe to Health Alerts & Camp Schedules",
    footer_news_ph: "Enter your email or mobile",
    footer_news_btn: "Subscribe",
    footer_copyright: "© 2026 Health and Care Hospital, Kot Sultan, Layyah. All rights reserved.",
    footer_privacy: "Privacy Policy",
    footer_terms: "Terms of Clinical Care",
    footer_notice: "Hospital Address & Notice: Health and Care Hospital, Main Indus Highway, Kot Sultan, District Layyah, Punjab, Pakistan. In acute emergencies, contact Rescue 1122 or visit our 24/7 Trauma and Emergency Ward immediately.",

    // Appointment Modal
    modal_badge: "Health and Care OPD Booking — Kot Sultan, Layyah",
    modal_title: "Reserve a Doctor's Token",
    modal_subtitle: "Select doctor, date, and preferred time slot for OPD in Kot Sultan.",
    modal_mode_lbl: "Consultation Mode",
    modal_type_clinic: "Hospital OPD",
    modal_type_clinic_sub: "Kot Sultan Campus, Layyah",
    modal_type_tele: "Online Telehealth",
    modal_type_tele_sub: "Video Call on WhatsApp / Portal",
    modal_name_lbl: "Patient Full Name *",
    modal_name_ph: "e.g. Muhammad Aslam",
    modal_phone_lbl: "Mobile Phone (e.g. 0300-XXXXXXX) *",
    modal_phone_ph: "e.g. 0300-1234567",
    modal_email_lbl: "Email Address *",
    modal_email_ph: "e.g. aslam@example.com",
    modal_date_lbl: "Preferred Date *",
    modal_addr_lbl: "Patient Area / Village (Optional)",
    modal_addr_ph: "e.g. Kot Sultan City, District Layyah",
    modal_dept_lbl: "Department",
    modal_doc_lbl: "Doctor / Specialist",
    modal_slot_lbl: "Select OPD Time Slot",
    modal_sym_lbl: "Brief Symptoms or Medical Problem",
    modal_sym_ph: "Describe your fever, pain, or chief complaint...",
    modal_submit_btn: "Confirm & Book OPD Token",
    modal_fee_note: "No advance payment required online. Pay token fee at reception.",

    // Auth Modal
    portal_badge: "Health and Care Digital Portal",
    portal_heading_login: "Patient & Staff Sign In",
    portal_heading_reg: "Create New Patient Account",
    portal_tab_login: "Sign In",
    portal_tab_register: "Create Patient Account",
    portal_role_patient: "Patient Sign-In",
    portal_role_staff: "Doctor / Admin Staff",
    portal_lbl_id: "Email, Phone, or MR Number *",
    portal_ph_id: "e.g. patient.tariq@example.com or HC-MR-1001",
    portal_lbl_pwd: "Password *",
    portal_ph_pwd: "Enter your portal password",
    portal_btn_signin: "Sign In to Health Portal",
    portal_to_reg: "New patient? Create Free Account →",
    portal_full_login: "Open Full Login Page",
    reg_lbl_name: "Full Name *",
    reg_ph_name: "e.g. Muhammad Aslam",
    reg_lbl_phone: "Mobile Phone *",
    reg_lbl_email: "Email Address *",
    reg_lbl_gender: "Gender",
    reg_lbl_dob: "Birth Date",
    reg_lbl_blood: "Blood Group",
    reg_lbl_addr: "Address (Kot Sultan / Layyah)",
    reg_ph_addr: "e.g. Main Bazar, Kot Sultan, Layyah",
    reg_lbl_pwd: "Password * (min 6)",
    reg_lbl_cfmpwd: "Confirm Password *",
    reg_btn_create: "Create Account & Get MR Number",
    reg_to_login: "← Already have an account? Sign In",
    portal_er_prompt: "Need emergency ambulance?",
    portal_er_btn: "Click here for immediate 24/7 ER",

    // Emergency Modal
    em_badge: "24/7 Kot Sultan Emergency Dispatch",
    em_title: "Immediate Critical Care",
    em_sub: "Live medical officers & ambulances ready in Kot Sultan.",
    em_1122_lbl: "Rescue 1122 Ambulance",
    em_1122_btn: "Dial 1122 Immediately",
    em_hosp_lbl: "Health and Care Hospital Emergency",
    em_gate_title: "Hospital Emergency Gate:",
    em_gate_addr: "Gate 1, Emergency Bay, Main Indus Highway, Kot Sultan, District Layyah"
  },

  ur: {
    // Language dropdown
    lang_btn: "اردو",
    lang_en: "English",
    lang_ur: "اردو (نستعلیق)",

    // Top ticker
    top_ticker_status: "کوٹ سلطان ایمرجنسی و ٹراما سینٹر: 24 گھنٹے کھلا ہے",
    top_ticker_address: "مین انڈس ہائی وے، کوٹ سلطان، ضلع لیہ",
    top_ticker_emergency: "ایمرجنسی ہیلپ لائن: 820122 (0606)",
    top_ticker_portal: "مریض پورٹل",

    // Navbar & Mobile Drawer
    brand_name: "ہیلتھ اینڈ کیئر",
    brand_hospital: "ہسپتال",
    brand_sub: "کوٹ سلطان، ضلع لیہ",
    nav_home: "صفحہ اول",
    nav_services: "طبی خدمات",
    nav_doctors: "ماہر ڈاکٹرز",
    nav_triage: "علامات کی جانچ",
    nav_why_us: "ہمارا انتخاب کیوں؟",
    nav_health_tools: "صحت کے آلات",
    nav_testimonials: "مریضوں کی رائے",
    nav_insights: "طبی تجاویز",
    nav_about: "ہمارے بارے میں",
    nav_contact: "رابطہ کریں",
    nav_book: "اپائنٹمنٹ بک کریں",
    nav_dashboard: "ڈیش بورڈ",
    nav_logout: "لاگ آؤٹ",
    btn_signin: "لاگ ان",
    btn_register: "اکاؤنٹ بنائیں",
    btn_emergency: "ایمرجنسی 24/7",
    btn_book_appointment: "اپائنٹمنٹ بک کریں",

    mobile_nav_title: "ہیلتھ اینڈ کیئر ہسپتال",
    mobile_services: "ہسپتال کی طبی خدمات",
    mobile_doctors: "ماہر پاکستانی ڈاکٹرز",
    mobile_triage: "علامات کی خودکار جانچ",
    mobile_why_us: "ہمارا انتخاب کیوں؟",
    mobile_health_tools: "بی ایم آئی و صحت کیلکولیٹر",
    mobile_testimonials: "مریضوں کے تاثرات",
    mobile_insights: "طبی مضامین و مشورے",
    mobile_book_token: "او پی ڈی ٹوکن بک کریں",
    mobile_emergency_btn: "ایمرجنسی: 820122 (0606)",

    // Hero Section
    hero_badge: "کوٹ سلطان، لیہ میں جدید ترین طبی و کلینکل سہولیات",
    hero_rating: "4.95 درجہ بندی",
    hero_title_1: "ہمدردانہ دیکھ بھال اور جدید علاج،",
    hero_title_2: "ہیلتھ اینڈ کیئر ہسپتال۔",
    hero_desc: "پاکستان کے مستند اور بورڈ سرٹیفائیڈ ماہر ڈاکٹرز اب کوٹ سلطان، ضلع لیہ میں۔ 24 گھنٹے ایمرجنسی سروس، جدید کمپیوٹرائزڈ لیبارٹری، کلر ڈوپلر الٹراساؤنڈ، ڈیجیٹل ایکسرے اور معیاری علاج ایک ہی چھت تلے۔",
    hero_btn_reserve: "اپائنٹمنٹ ٹوکن بک کریں",
    hero_btn_ai_triage: "AI علامات کا معائنہ",
    hero_treated_num: "15,000+ کامیاب علاج",
    hero_treated_sub: "لیہ اور کوٹ سلطان کے صحتیاب مریض",
    hero_pmdc_title: "پی ایم ڈی سی اور ایف سی پی ایس تصدیق شدہ",
    hero_pmdc_sub: "مستند پاکستانی ماہر ڈاکٹرز",
    hero_phc_title: "پنجاب ہیلتھ کیئر منظور شدہ",
    hero_phc_sub: "پنجاب ہیلتھ کیئر کمیشن لائسنس یافتہ",
    hero_doc_fellow: "کنگ ایڈورڈ و سی پی ایس پی فیلو",
    hero_doc_name: "پروفیسر ڈاکٹر محمد طارق",
    hero_doc_role: "سربراہ امراضِ قلب، ہیلتھ اینڈ کیئر، کوٹ سلطان",
    hero_float1_title: "کوٹ سلطان او پی ڈی کھلا ہے",
    hero_float1_sub: "او پی ڈی ٹوکن: آج دستیاب ہیں",
    hero_float2_title: "ایمرجنسی و آئی سی یو وارڈ",
    hero_float2_sub: "کوٹ سلطان میں 24 گھنٹے تیار",

    // Quick Booking Widget
    qb_badge: "ہیلتھ اینڈ کیئر او پی ڈی بکنگ",
    qb_loc: "• کوٹ سلطان، لیہ",
    qb_heading: "اپنے ماہر ڈاکٹر کا ٹوکن فوری بک کریں",
    qb_mode_clinic: "ہسپتال او پی ڈی (کوٹ سلطان)",
    qb_mode_tele: "آن لائن ویڈیو مشورہ",
    qb_dept_label: "1۔ طبی شعبہ",
    qb_doctor_label: "2۔ ماہر ڈاکٹر",
    qb_date_label: "3۔ مطلوبہ تاریخ",
    qb_submit_btn: "دستیابی چیک کریں",
    qb_book_now: "ابھی ٹوکن بک کریں",
    qb_dept_all: "تمام شعبہ جات (کوٹ سلطان)",
    qb_dept_cardio: "امراضِ قلب و دل کی نگہداشت",
    qb_dept_neuro: "نیورو سرجری و مہرے",
    qb_dept_peds: "امراضِ اطفال (بچوں کے ماہر)",
    qb_dept_ortho: "ہڈی، جوڑ و فریکچر",
    qb_dept_derma: "امراضِ جلد و لیزر",
    qb_dept_general: "انٹرنل میڈیسن و شوگر",
    qb_trust_1: "فوری او پی ڈی ٹوکن اور تصدیقی پیغام",
    qb_trust_2: "پنجاب ہیلتھ کیئر کمیشن سے منظور شدہ",
    qb_trust_3: "صحت سہولت کارڈ اور آسان معاونت",

    // Core Services
    services_badge: "کوٹ سلطان، لیہ میں جدید علاج",
    services_title: "جامع طبی اور سرجیکل خدمات",
    services_desc: "مین انڈس ہائی وے، کوٹ سلطان پر جدید الٹراساؤنڈ، کمپیوٹرائزڈ لیبارٹری، 24 گھنٹے فارمیسی اور جدید آپریشن تھیٹرز سے آراستہ۔",
    srv1_tag: "ڈیجیٹل کلینک",
    srv1_title: "آن لائن ویڈیو کنسلٹیشن",
    srv1_desc: "کوٹ سلطان، کروڑ یا فتح پور سے گھر بیٹھے تجربہ کار ڈاکٹرز سے ویڈیو کال پر مشورہ کریں۔ فوری ڈیجیٹل نسخہ موبائل پر موصول کریں۔",
    srv1_li1: "ملتان یا لاہور کے طویل سفر سے بچت",
    srv1_li2: "واٹس ایپ اور پورٹل پر فوری ای نسخہ",
    srv1_li3: "فالو اپ معائنہ کی سہولت شامل",
    srv1_btn: "آن لائن مشورہ لیں",

    srv2_tag: "مستند تشخیصی لیب",
    srv2_title: "کمپیوٹرائزڈ لیب و الٹراساؤنڈ",
    srv2_desc: "مکمل آٹومیٹڈ خون و کیمسٹری اینالائزر، کلر ڈوپلر الٹراساؤنڈ، ڈیجیٹل ایکسرے اور اسی روز قابلِ اعتماد رپورٹس۔",
    srv2_li1: "خون، جگر اور گردے کے جدید ٹیسٹ",
    srv2_li2: "ہائی ریزولوشن کلر ڈوپلر الٹراساؤنڈ",
    srv2_li3: "بین الاقوامی معیار کے مطابق درست رپورٹس",
    srv2_btn: "لیب ٹیسٹ بک کریں",

    srv3_tag: "مرکزِ امراضِ قلب",
    srv3_title: "کارڈیالوجی و ایمرجنسی ای سی جی",
    srv3_desc: "پروفیسر ڈاکٹر محمد طارق کی زیرِ نگرانی۔ 12 لیڈ ای سی جی، 2D ایکو کارڈیوگرافی، بلڈ پریشر کنٹرول اور ہارٹ اٹیک کا فوری علاج۔",
    srv3_li1: "دل کی ہنگامی کیفیت میں فوری سنبھال",
    srv3_li2: "دل کا الٹراساؤنڈ اور کلر فلو امیجنگ",
    srv3_li3: "ہارٹ اٹیک سے بچاؤ کے جدید پروٹوکول",
    srv3_btn: "ماہر امراضِ قلب سے وقت لیں",

    srv4_tag: "دماغ و مہرے کا مرکز",
    srv4_title: "نیورو سرجری و مہرہ کیئر",
    srv4_desc: "ڈاکٹر آصف علی کی زیرِ نگرانی۔ لنگڑی کے درد (سیاٹیکا)، مہروں کے دباؤ، شدید آدھے سر کے درد، سر کی چوٹ اور فالج کا جدید علاج۔",
    srv4_li1: "اینڈوسکوپک ڈسک علاج کی رہنمائی",
    srv4_li2: "فالج اور لقوہ کی بحالیِ صحت",
    srv4_li3: "شدید مائیگرین اور اعصابی درد سے نجات",
    srv4_btn: "نیورو کنسلٹ بک کریں",

    srv5_tag: "ہڈی و جوڑ کی نگہداشت",
    srv5_title: "آرتھوپیڈکس و فریکچر کیئر",
    srv5_desc: "پروفیسر ڈاکٹر یاسمین راشد کی زیرِ نگرانی۔ 24 گھنٹے سرجیکل ٹراما کیئر، ہڈی جوڑنے، گھٹنوں کے درد اور فزیوتھراپی کی سہولیات۔",
    srv5_li1: "ہنگامی پلستر اور ہڈی کی سرجری",
    srv5_li2: "گھٹنے اور کولہے کے جوڑوں کا علاج",
    srv5_li3: "مکمل فزیوتھراپی شعبہ دستیاب",
    srv5_btn: "آرتھوپیڈک ٹوکن بک کریں",

    srv6_tag: "ماں اور بچے کی صحت",
    srv6_title: "امراضِ اطفال و چائلڈ کیئر",
    srv6_desc: "ڈاکٹر عائشہ صدیقہ کی قیادت میں۔ نوزائیدہ بچوں کی نرسری، یرقان کے لیے فوٹو تھراپی، حفاظتی ٹیکہ جات اور نمونیہ کا فوری علاج۔",
    srv6_li1: "نوزائیدہ بچوں کی فوٹو تھراپی و انکیوبیٹر",
    srv6_li2: "مکمل ای پی آئی حفاظتی ویکسین شیڈول",
    srv6_li3: "بچوں کی نشوونما اور غذائی رہنمائی",
    srv6_btn: "بچوں کے ماہر ڈاکٹر کا وقت لیں",

    // AI Symptom Checker
    triage_badge: "ہیلتھ اینڈ کیئر اسمارٹ علامات سسٹم",
    triage_title: "سمجھ نہیں آ رہی کس ڈاکٹر کو دکھائیں؟ اپنی علامات ابھی چیک کریں۔",
    triage_desc: "ہمارا کلینکل نظام کوٹ سلطان اور لیہ کے خاندانوں کو فوری طور پر علامات کے مطابق درست ماہر ڈاکٹر، خطرے کی شدت اور ابتدائی رہنمائی فراہم کرتا ہے۔",
    triage_emergency_notice: "ایمرجنسی تنبیہ: اگر کسی کو سینے میں شدید درد، روڈ ایکسیڈنٹ یا اچانک بے ہوشی ہو تو فوری کوٹ سلطان ایمرجنسی سینٹر لائیں یا (0606) 820122 یا ریسکیو 1122 پر کال کریں۔",
    triage_input_label: "AI ڈاکٹر کو اپنی علامات تفصیل سے لکھیں:",
    triage_offline_badge: "100% آف لائن اسمارٹ تشخیص",
    triage_placeholder: "اپنی علامات اردو یا انگریزی میں لکھیں (مثلاً: 'مجھے صبح سے سینے میں دباؤ اور سانس لینے میں دشواری ہے' یا 'بچے کو تیز بخار اور کھانسی ہے' یا 'گرنے سے گھٹنے میں شدید سوجن ہے')...",
    triage_btn_analyze: "AI سے علامات کا تجزیہ کریں",
    triage_btn_clear: "تحریر صاف کریں",
    triage_chips_label: "یا فوری جانچ کے لیے کسی عام علامت پر کلک کریں:",
    triage_chip_1: "دل اور سینے کا درد",
    triage_chip_2: "شدید دردِ سر و مائیگرین",
    triage_chip_3: "تیز بخار اور کپکپی (ٹائیفائیڈ/ملیریا)",
    triage_chip_4: "گھٹنے کا فریکچر و جوڑوں کا درد",
    triage_chip_5: "بچے کی کھانسی و تیز سانس",
    triage_chip_6: "جلد کی الرجی و خارش",
    triage_chip_7: "شوگر اور ذیابیطس کی علامات",
    triage_empty_title: "اوپر اپنی علامات لکھیں یا کسی مثال پر کلک کریں۔",
    triage_empty_desc: "سسٹم آپ کی علامات کا تجزیہ کر کے خطرے کی سطح اور کوٹ سلطان کے بہترین ڈاکٹر کی سفارش کرے گا۔",

    // Doctors Section
    doctors_badge: "ہمارا مستند میڈیکل پینل",
    doctors_title: "نامور پاکستانی ماہر ڈاکٹرز سے مشورہ کریں",
    doctors_desc: "ہیلتھ اینڈ کیئر کوٹ سلطان میں ہر کنسلٹنٹ اعلیٰ ایف سی پی ایس / ایف آر سی ایس ڈگری اور ٹیچنگ ہسپتال کے وسیع تجربے کا حامل ہے۔",
    tab_all: "تمام ماہرین",
    tab_cardiology: "امراضِ قلب",
    tab_neurology: "نیورو سرجری",
    tab_pediatrics: "امراضِ اطفال",
    tab_orthopedics: "ہڈی و جوڑ",
    tab_dermatology: "امراضِ جلد",
    tab_general: "جنرل میڈیسن",
    srv_cardio_title: "کارڈیالوجی و ای سی جی",
    srv_neuro_title: "نیورو سرجری و مہرہ",
    srv_ortho_title: "ہڈی جوڑ و فریکچر کیئر",
    srv_peds_title: "بچوں کی نرسری",
    stat_4_val: "5 منٹ سے کم",
    doc_tariq_short: "پروفیسر ڈاکٹر محمد طارق",
    doc_faisal_short: "ڈاکٹر فیصل سلطان",
    doc_ayesha_short: "ڈاکٹر عائشہ صدیقہ",
    reg_full_page: "مکمل صفحہ",
    doc_banner_title: "کوٹ سلطان میں درست ڈاکٹر کے انتخاب میں مدد چاہیے؟",
    doc_banner_desc: "ہمارا ہیلپ ڈیسک ٹوکن کے اوقات، فیس اور ڈاکٹرز کی دستیابی کے لیے ہر وقت موجود ہے۔",

    // Why Choose Us
    why_badge: "ہیلتھ اینڈ کیئر کا معیار",
    why_title: "کوٹ سلطان، ضلع لیہ میں جدید ترین طبی مرکز",
    why_desc: "مقامی سطح پر اعلیٰ معیار کی طبی سہولیات تاکہ کوٹ سلطان، کروڑ لعل عیسن اور لیہ کے شہریوں کو علاج کے لیے دور دراز سفر نہ کرنا پڑے۔",
    why_b1_tag: "تصدیق شدہ کلینکل معیار",
    why_b1_title: "جدید آپریشن تھیٹرز کے ساتھ منظور شدہ ہسپتال",
    why_b1_desc: "ہمارے ہسپتال میں پنجاب ہیلتھ کیئر کمیشن کے اصولوں کے مطابق جدید ماڈیولر آپریشن تھیٹرز، سٹرلائزیشن یونٹ اور علیحدہ سرجیکل وارڈز موجود ہیں۔",
    why_b1_s1: "ایمرجنسی، لیبر و ڈلیوری روم",
    why_b1_s2: "مستند پی ایم ڈی سی کنسلٹنٹس",
    why_b2_tag: "جدید تشخیصی لیب",
    why_b2_title: "اسی روز کمپیوٹرائزڈ ٹیسٹ رپورٹس",
    why_b2_desc: "آٹومیٹک بائیو کیمسٹری، سی بی سی، ہیپاٹائٹس اسکریننگ، ڈینگی، لپڈ پروفائل اور ڈیجیٹل ایکسرے کی فوری رپورٹس۔",
    why_b2_foot: "درست اور قابلِ بھروسہ رپورٹس",
    why_b3_tag: "مریض دوست سہولت",
    why_b3_title: "مناسب فیس اور صحت کارڈ ڈیسک",
    why_b3_desc: "مناسب او پی ڈی فیس (1,200 تا 2,000 روپے) اور مستحق خاندانوں کے لیے خصوصی رعایت و صحت سہولت معاونت۔",
    why_b3_foot: "کمیونٹی کی ہمدردانہ خدمت",
    why_b4_tag: "ایمبولینس سروس",
    why_b4_title: "مکمل آراستہ موبائل ایمبولینس",
    why_b4_desc: "کوٹ سلطان اور گردونواح کے دیہات کے لیے آکسیجن، ہنگامی ادویات اور تربیت یافتہ عملے کے ساتھ 24 گھنٹے ایمبولینس سروس۔",
    why_b4_foot: "کال کریں: 820122 (0606)",
    why_b5_tag: "آسان اور مرکزی مقام",
    why_b5_title: "مین انڈس ہائی وے، کوٹ سلطان پر مرکزی مقام",
    why_b5_desc: "لیہ، کروڑ، فتح پور اور چوک اعظم سے آسان رسائی، کشادہ پارکنگ، وہیل چیئر ریمپ اور 24 گھنٹے سولر بیک اپ پاور۔",
    why_b5_btn: "راستہ دیکھیں اور تشریف لائیں",
    stat_1_lbl: "علاج شدہ مریض",
    stat_2_lbl: "مریضوں کا اطمینان",
    stat_3_lbl: "ایمرجنسی و لیبارٹری",
    stat_4_lbl: "فوری ایمرجنسی معائنہ",

    // BMI Calculator
    bmi_badge: "صحت کی جانچ کے آلات",
    bmi_title: "اپنا بی ایم آئی (BMI) اور صحت کا اسکور چیک کریں",
    bmi_desc: "ہمارے علاقے میں شوگر، بلڈ پریشر اور یورک ایسڈ عام مسائل ہیں۔ اپنا باڈی ماس انڈیکس جان کر دل اور میٹابولک صحت کا اندازہ لگائیں۔",
    bmi_perk_1: "فوری حساب",
    bmi_perk_2: "مفت اور رازدارانہ",
    bmi_lbl_height: "قد (سینٹی میٹر)",
    bmi_lbl_weight: "وزن (کلوگرام)",
    bmi_lbl_age: "عمر",
    bmi_btn_calc: "صحت کا رسک اور بی ایم آئی معلوم کریں",

    // Patient Stories & Feedback
    stories_badge: "مریضوں کے حقیقی تجربات",
    stories_title: "کوٹ سلطان اور ضلع لیہ کے مریضوں کی کہانیاں",
    stories_desc: "ہیلتھ اینڈ کیئر ہسپتال سے شفا پانے والے خاندانوں کی مستند آراء پڑھیں۔",
    stories_tab_all: "تمام آراء",
    stories_tab_tele: "ٹیلی ہیلتھ",
    fb_banner_title: "ہیلتھ اینڈ کیئر کے بارے میں اپنا تجربہ بیان کریں",
    fb_banner_desc: "آپ کی رائے کوٹ سلطان اور ضلع لیہ کے دیگر خاندانوں کی رہنمائی کرتی ہے۔",
    fb_toggle_btn: "اپنی رائے درج کریں",
    fb_lbl_name: "آپ کا نام *",
    fb_ph_name: "مثلاً: محمد طارق",
    fb_lbl_dept: "شعبہ",
    fb_lbl_treatment: "حاصل کردہ علاج",
    fb_ph_treatment: "مثلاً: او پی ڈی معائنہ",
    fb_lbl_rating: "درجہ بندی",
    fb_ph_comments: "ہمارے ڈاکٹرز اور عملے کے ساتھ اپنا تجربہ لکھیں...",
    fb_submit_btn: "رائے جمع کروائیں",

    // Health Plans
    plans_badge: "احتیاطی صحت کے پیکجز",
    plans_title: "شفاف کلینکل کیئر پلانز",
    plans_desc: "کوٹ سلطان اور لیہ کے افراد اور خاندانوں کے لیے جامع صحت کی سہولیات۔",
    plan1_title: "بنیادی صحت پلان",
    plan1_desc: "ان افراد کے لیے جو باقاعدہ طبی معائنہ کروانا چاہتے ہیں۔",
    plan_per_month: "/ ماہانہ",
    plan1_li1: "2 مفت او پی ڈی ماہر ڈاکٹر کے معائنے",
    plan1_li2: "مکمل خون (CBC) اور شوگر کا ٹیسٹ",
    plan1_li3: "ہسپتال فارمیسی پر 15% رعایت",
    plan1_li4: "مفت بلڈ پریشر اور ای سی جی اسکریننگ",
    plan1_btn: "بنیادی پیکج منتخب کریں",

    plan2_badge: "تجویز کردہ فیملی پلان",
    plan2_title: "مکمل فیملی کیئر",
    plan2_desc: "6 تک خاندان کے افراد کے لیے مکمل طبی تحفظ۔",
    plan2_li1: "لامحدود ایمرجنسی معائنہ کی سہولت",
    plan2_li2: "بچوں کے مفت حفاظتی ٹیکے اور نشوونما چیک اپ",
    plan2_li3: "تمام الٹراساؤنڈ اور لیب ٹیسٹ پر 25% رعایت",
    plan2_li4: "ترجیحی او پی ڈی ڈاکٹر ٹوکن",
    plan2_li5: "کوٹ سلطان میں مفت ایمبولینس ٹرانسپورٹ",
    plan2_btn: "فیملی پیکج حاصل کریں",

    plan3_title: "ایگزیکٹو شوگر و دل کی نگہداشت",
    plan3_desc: "بزرگ والدین کے دائمی امراض کی مکمل دیکھ بھال۔",
    plan3_li1: "ماہانہ شوگر (HbA1c)، گردے اور کولیسٹرول ٹیسٹ",
    plan3_li2: "24/7 سینئر میڈیکل آفیسر سے رابطہ",
    plan3_li3: "سال میں ایک بار ایکو کارڈیوگرافی اور کلر ڈوپلر",
    plan3_li4: "پرائیویٹ ایئر کنڈیشنڈ کمرے میں ترجیح",
    plan3_btn: "ایگزیکٹو پلان منتخب کریں",

    // Health Blog / Insights
    tips_badge: "صحت کی آگاہی",
    tips_title: "لیہ اور پنجاب کے لیے مفید طبی مشورے",
    tips_sub: "ہیلتھ اینڈ کیئر کے ماہر ڈاکٹرز کی تحریر کردہ",
    blog1_cat: "امراضِ قلب",
    blog1_read: "• 5 منٹ مطالعہ",
    blog1_title: "جنوبی پنجاب میں غذائی عادات اور دل کے امراض کی ابتدائی علامات",
    blog1_desc: "زیادہ گھی کا استعمال، تمباکو نوشی اور ورزش کی کمی دل کے خطرات بڑھاتی ہے۔ جانیں سیڑھیاں چڑھتے سانس پھولنا دل کی شریانوں کی رکاوٹ کی علامت کیسے ہو سکتا ہے۔",
    blog1_dept: "شعبہ امراضِ قلب",
    blog2_cat: "انٹرنل میڈیسن",
    blog2_read: "• 6 منٹ مطالعہ",
    blog2_title: "موسمی ڈینگی، ٹائیفائیڈ اور شوگر کی پیچیدگیوں سے بچاؤ",
    blog2_desc: "صاف پانی، مچھروں سے بچاؤ اور HbA1c کو 7.0 سے نیچے رکھ کر گردوں اور اعصاب کو محفوظ رکھنے کے عملی طریقے۔",
    blog2_dept: "شعبہ میڈیسن",
    blog3_cat: "امراضِ اطفال",
    blog3_read: "• 4 منٹ مطالعہ",
    blog3_title: "بچوں کے حفاظتی ٹیکے (EPI) اور سردیوں میں نمونیہ سے بچاؤ",
    blog3_desc: "کوٹ سلطان اور لیہ کی ماؤں کے لیے ضروری حفاظتی ٹیکوں کا شیڈول اور بچوں میں نمونیہ کی تیز سانس پہچاننے کا طریقہ۔",
    blog3_dept: "شعبہ اطفال",

    // Contact Us Section
    contact_badge: "رابطہ کیجیے",
    contact_title: "ہیلتھ اینڈ کیئر ہسپتال سے رابطہ کریں",
    contact_desc: "کوٹ سلطان میں او پی ڈی اوقات، لیبارٹری فیس، ڈاکٹرز کی دستیابی یا صحت سہولت کارڈ سے متعلق کسی بھی سوال کے لیے براہِ راست پیغام بھیجیں۔",
    contact_campus_lbl: "ہسپتال کیمپس",
    contact_campus_val: "مین انڈس ہائی وے، کوٹ سلطان، ضلع لیہ",
    contact_desk_lbl: "ایمرجنسی و ہیلپ ڈیسک",
    contact_form_title: "ہمیں پیغام بھیجیں",
    contact_form_sub: "ہماری انتظامیہ تمام پیغامات کا جائزہ لے کر بروقت جواب دیتی ہے۔",
    contact_lbl_name: "آپ کا مکمل نام *",
    contact_ph_name: "مثلاً: محمد بلال",
    contact_lbl_email: "ای میل ایڈریس *",
    contact_ph_email: "مثلاً: bilal@example.com",
    contact_lbl_phone: "فون نمبر",
    contact_ph_phone: "مثلاً: 1234567-0300",
    contact_lbl_subject: "موضوع *",
    contact_ph_subject: "مثلاً: او پی ڈی اوقات یا لیب معلومات",
    contact_lbl_msg: "پیغام *",
    contact_ph_msg: "اپنا سوال یا پیغام یہاں تحریر کریں...",
    contact_btn_send: "ہسپتال ڈیسک کو پیغام بھیجیں",

    // Footer
    footer_desc: "ہیلتھ اینڈ کیئر ہسپتال، کوٹ سلطان ضلع لیہ میں ایک جدید ملٹی سپیشلٹی ہسپتال و تشخیصی مرکز ہے جو تجربہ کار پاکستانی ڈاکٹرز اور ایمرجنسی سہولیات آپ کی دہلیز پر فراہم کرتا ہے۔",
    footer_phc_badge: "پی ایچ سی منظور شدہ",
    footer_pmdc_badge: "پی ایم ڈی سی تصدیق شدہ ڈاکٹرز",
    footer_iso_badge: "معیاری تشخیصی لیب",
    footer_depts: "طبی مراکز",
    footer_quick_links: "ہسپتال وسائل",
    footer_ambulance_link: "24/7 ایمبولینس سروس",
    footer_contact_title: "ہسپتال کا پتہ اور ایمرجنسی",
    footer_open_247: "24/7 کھلا ہے",
    footer_addr: "مین انڈس ہائی وے، کوٹ سلطان، ضلع لیہ، پنجاب، پاکستان",
    footer_em_phone: "ایمرجنسی ڈسپیچ: 820122 (0606) / 0300-1234567",
    footer_rescue: "ریسکیو 1122 سے منسلک • 24 گھنٹے فارمیسی موجود",
    footer_news_title: "طبی الرٹس اور فری میڈیکل کیمپ کی اطلاع پائیں",
    footer_news_ph: "اپنا ای میل درج کریں",
    footer_news_btn: "سبسکرائب کریں",
    footer_copyright: "© 2026 ہیلتھ اینڈ کیئر ہسپتال، کوٹ سلطان، لیہ۔ جملہ حقوق محفوظ ہیں۔",
    footer_privacy: "رازداری کی پالیسی",
    footer_terms: "طبی شرائط و ضوابط",
    footer_notice: "ہسپتال کا پتہ و اطلاع: ہیلتھ اینڈ کیئر ہسپتال، مین انڈس ہائی وے، کوٹ سلطان، ضلع لیہ۔ شدید ہنگامی صورتحال میں فوری ریسکیو 1122 سے رابطہ کریں یا ہمارے 24/7 ایمرجنسی وارڈ تشریف لائیں۔",

    // Appointment Modal
    modal_badge: "ہیلتھ اینڈ کیئر او پی ڈی بکنگ — کوٹ سلطان، لیہ",
    modal_title: "ڈاکٹر کا او پی ڈی ٹوکن بک کریں",
    modal_subtitle: "کوٹ سلطان او پی ڈی کے لیے ڈاکٹر، تاریخ اور پسندیدہ وقت منتخب کریں۔",
    modal_mode_lbl: "مشورے کا طریقہ",
    modal_type_clinic: "ہسپتال او پی ڈی",
    modal_type_clinic_sub: "کوٹ سلطان کیمپس، لیہ",
    modal_type_tele: "آن لائن ویڈیو مشورہ",
    modal_type_tele_sub: "واٹس ایپ / پورٹل پر ویڈیو کال",
    modal_name_lbl: "مریض کا مکمل نام *",
    modal_name_ph: "مثلاً: محمد اسلم",
    modal_phone_lbl: "موبائل نمبر *",
    modal_phone_ph: "مثلاً: 1234567-0300",
    modal_email_lbl: "ای میل ایڈریس *",
    modal_email_ph: "مثلاً: aslam@example.com",
    modal_date_lbl: "مطلوبہ تاریخ *",
    modal_addr_lbl: "علاقہ / گاؤں (اختیاری)",
    modal_addr_ph: "مثلاً: کوٹ سلطان شہر، ضلع لیہ",
    modal_dept_lbl: "طبی شعبہ",
    modal_doc_lbl: "ماہر ڈاکٹر",
    modal_slot_lbl: "او پی ڈی کا وقت منتخب کریں",
    modal_sym_lbl: "علامات یا بیماری کی مختصر تفصیل",
    modal_sym_ph: "بخار، درد یا دیگر تکلیف کی تفصیل لکھیں...",
    modal_submit_btn: "او پی ڈی ٹوکن کی تصدیق کریں",
    modal_fee_note: "آن لائن پیشگی ادائیگی کی ضرورت نہیں۔ فیس استقبالیہ پر ادا کریں۔",

    // Auth Modal
    portal_badge: "ہیلتھ اینڈ کیئر ڈیجیٹل پورٹل",
    portal_heading_login: "مریض اور عملہ لاگ ان",
    portal_heading_reg: "نیا مریض اکاؤنٹ بنائیں",
    portal_tab_login: "لاگ ان کریں",
    portal_tab_register: "نیا اکاؤنٹ بنائیں",
    portal_role_patient: "مریض لاگ ان",
    portal_role_staff: "ڈاکٹر / ایڈمن عملہ",
    portal_lbl_id: "ای میل، فون، یا ایم آر نمبر *",
    portal_ph_id: "مثلاً: patient.tariq@example.com یا HC-MR-1001",
    portal_lbl_pwd: "پاس ورڈ *",
    portal_ph_pwd: "اپنا پاس ورڈ درج کریں",
    portal_btn_signin: "ہیلتھ پورٹل میں لاگ ان کریں",
    portal_to_reg: "نئے مریض ہیں؟ مفت اکاؤنٹ بنائیں ←",
    portal_full_login: "مکمل لاگ ان صفحہ کھولیں",
    reg_lbl_name: "مکمل نام *",
    reg_ph_name: "مثلاً: محمد اسلم",
    reg_lbl_phone: "موبائل فون *",
    reg_lbl_email: "ای میل ایڈریس *",
    reg_lbl_gender: "جنس",
    reg_lbl_dob: "تاریخِ پیدائش",
    reg_lbl_blood: "بلڈ گروپ",
    reg_lbl_addr: "پتہ (کوٹ سلطان / لیہ)",
    reg_ph_addr: "مثلاً: مین بازار، کوٹ سلطان، لیہ",
    reg_lbl_pwd: "پاس ورڈ * (کم از کم 6 حروف)",
    reg_lbl_cfmpwd: "پاس ورڈ کی تصدیق *",
    reg_btn_create: "اکاؤنٹ بنائیں اور ایم آر نمبر حاصل کریں",
    reg_to_login: "→ پہلے سے اکاؤنٹ موجود ہے؟ لاگ ان کریں",
    portal_er_prompt: "ہنگامی ایمبولینس چاہیے؟",
    portal_er_btn: "فوری 24/7 ایمرجنسی کے لیے کلک کریں",

    // Emergency Modal
    em_badge: "24/7 کوٹ سلطان ایمرجنسی ڈسپیچ",
    em_title: "فوری ہنگامی طبی امداد",
    em_sub: "کوٹ سلطان میں میڈیکل آفیسرز اور ایمبولینسز ہمہ وقت تیار ہیں۔",
    em_1122_lbl: "ریسکیو 1122 ایمبولینس",
    em_1122_btn: "فوری 1122 ڈائل کریں",
    em_hosp_lbl: "ہیلتھ اینڈ کیئر ہسپتال ایمرجنسی",
    em_gate_title: "ہسپتال ایمرجنسی گیٹ:",
    em_gate_addr: "گیٹ 1، ایمرجنسی بے، مین انڈس ہائی وے، کوٹ سلطان، ضلع لیہ"
  }
};

// Urdu Doctor Data Overrides
const DOCTORS_UR = {
  'dr-muhammad-tariq': {
    name: 'پروفیسر ڈاکٹر محمد طارق، MBBS, FCPS',
    title: 'پروفیسر و سینئر انٹرونشنل کارڈیالوجسٹ',
    hospital: 'پنجاب انسٹیٹیوٹ آف کارڈیالوجی و ہیلتھ اینڈ کیئر، کوٹ سلطان',
    badge: 'ہیڈ آف کارڈیالوجی',
    bio: 'دل کے امراض، اینجیوگرافی، ہنگامی اینجیو پلاسٹی، ہارٹ اٹیک کے فوری علاج اور 2D ایکو کارڈیوگرافی کے نامور ماہر۔',
    nextAvailable: 'آج شام 3:00 بجے',
    tags: ['اینجیو پلاسٹی', 'ہارٹ اٹیک کیئر', 'ایکو کارڈیوگرافی']
  },
  'dr-asif-ali': {
    name: 'ڈاکٹر آصف علی، MBBS, FCPS',
    title: 'کنسلٹنٹ نیورو سرجن و مہرہ سپیشلسٹ',
    hospital: 'نشتر میڈیکل یونیورسٹی و ہیلتھ اینڈ کیئر، کوٹ سلطان',
    badge: 'سینئر نیورو سرجن',
    bio: 'مہروں کی اینڈوسکوپک سرجری، سر کی چوٹ (ٹراما)، فالج کی بحالی اور شدید مائیگرین کے جدید طریقہ علاج کے ماہر۔',
    nextAvailable: 'کل صبح 11:00 بجے',
    tags: ['مہروں کی سرجری', 'فالج کا کنٹرول', 'سر کی چوٹ']
  },
  'dr-ayesha-siddiqa': {
    name: 'ڈاکٹر عائشہ صدیقہ، MBBS, FCPS',
    title: 'کنسلٹنٹ پیڈیاٹریشن و نوزائیدہ بچوں کی ماہر',
    hospital: 'چلڈرن ہسپتال ملتان و ہیلتھ اینڈ کیئر، کوٹ سلطان',
    badge: 'گولڈ میڈلسٹ ماہر اطفال',
    bio: 'بچوں کی جسمانی نشوونما، حفاظتی ٹیکہ جات، نوزائیدہ بچوں کی دیکھ بھال اور نمونیہ کے ہمدردانہ علاج کی ماہر۔',
    nextAvailable: 'آج شام 4:30 بجے',
    tags: ['بچوں کی نشوونما', 'حفاظتی ٹیکے', 'نوزائیدہ نگہداشت']
  },
  'dr-yasmin-rashid': {
    name: 'پروفیسر ڈاکٹر یاسمین راشد، MBBS, FRCOG, FCPS',
    title: 'پروفیسر و کنسلٹنٹ سرجن',
    hospital: 'کنگ ایڈورڈ / فاطمہ جناح میڈیکل و ہیلتھ اینڈ کیئر، کوٹ سلطان',
    badge: 'سینئر پروفیسر',
    bio: 'سرجیکل نگہداشت، ہنگامی ٹراما کیئر، ہڈیوں کے فریکچر اور خواتین کی صحت کے شعبے میں طویل تجربہ کار لیڈر۔',
    nextAvailable: 'بدھ دوپہر 12:00 بجے',
    tags: ['سرجیکل کیئر', 'ٹراما کیئر', 'ہڈی جوڑ سرجری']
  },
  'dr-sania-nishtar': {
    name: 'ڈاکٹر ثانیہ نشتر، MBBS, FRCP, PhD',
    title: 'کنسلٹنٹ کارڈیالوجسٹ و احتیاطی صحت ماہر',
    hospital: 'خیبر میڈیکل کالج / CPSP و ہیلتھ اینڈ کیئر، کوٹ سلطان',
    badge: 'ہیلتھ لیڈرشپ فیلو',
    bio: 'امراضِ قلب کی احتیاطی تدابیر، ہائی بلڈ پریشر کنٹرول، جلد و میٹابولک امراض کی عالمی سطح پر تسلیم شدہ ماہر۔',
    nextAvailable: 'کل دوپہر 2:00 بجے',
    tags: ['احتیاطی نگہداشت', 'امراض قلب کنٹرول', 'کلینکل ہیلتھ']
  },
  'dr-faisal-sultan': {
    name: 'ڈاکٹر فیصل سلطان، MBBS, Dipl. ABIM',
    title: 'کنسلٹنٹ فزیشن و شوگر سپیشلسٹ',
    hospital: 'کنگ ایڈورڈ / شوکت خانم و ہیلتھ اینڈ کیئر، کوٹ سلطان',
    badge: 'ڈپلومیٹ امریکن بورڈ',
    bio: 'شوگر کے پیچیدہ مسائل، موسمی متعدی امراض (ٹائیفائیڈ، ڈینگی، ہیپاٹائٹس) اور انٹرنل میڈیسن کے سینئر فزیشن۔',
    nextAvailable: 'آج شام 5:00 بجے',
    tags: ['شوگر کنٹرول', 'متعدی امراض', 'انٹرنل میڈیسن']
  }
};

// Urdu Testimonials Overrides (preserves DB rows cleanly while localizing UI display)
const TESTIMONIALS_UR = {
  'Chaudhry Tariq Mehmood': {
    name: 'چوہدری طارق محمود',
    role: 'ہارٹ اسٹنٹ مریض • 58 سال',
    age: 'کوٹ سلطان، لیہ',
    treatment: 'ہنگامی پرائمری انجیو پلاسٹی',
    recoveryTime: '48 گھنٹوں میں صحتیاب ڈسچارج',
    quote: 'جب مجھے سینے میں شدید درد ہوا تو ہیلتھ اینڈ کیئر کوٹ سلطان کے ایمرجنسی عملے نے چند منٹوں میں سنبھالا۔ پروفیسر ڈاکٹر محمد طارق نے نہایت مہارت سے انجیو پلاسٹی کی۔ اب دل کی ایمرجنسی کے لیے ملتان یا لاہور جانے کی ضرورت نہیں۔'
  },
  'Mrs. Nasreen Akhtar': {
    name: 'محترمہ نسرین اختر',
    role: 'ٹیلی ہیلتھ مریض • 46 سال',
    age: 'کوٹ سلطان، لیہ',
    treatment: 'آن لائن مشورہ و ذیابیطس کنٹرول',
    recoveryTime: 'بلڈ شوگر مکمل کنٹرول میں',
    quote: 'کوٹ سلطان میں گھر بیٹھے ہیلتھ اینڈ کیئر پورٹل کے ذریعے ڈاکٹر فیصل سلطان سے رابطے نے میری والدہ کو طویل سفر کی تکلیف سے بچایا۔ نسخہ اور لیب ٹیسٹ کی ہدایات موبائل پر واضح موصول ہوئیں۔'
  },
  'Malik Muhammad Imran': {
    name: 'ملک محمد عمران',
    role: 'آرتھوپیڈک مریض • 34 سال',
    age: 'کوٹ سلطان، لیہ',
    treatment: 'پیچیدہ فریکچر سرجیکل کیئر',
    recoveryTime: 'مکمل چال بحال ہو گئی',
    quote: 'انڈس ہائی وے پر موٹر سائیکل حادثے میں میری ٹانگ شدید ٹوٹ گئی تھی۔ پروفیسر ڈاکٹر یاسمین راشد اور ان کی ٹیم نے کوٹ سلطان میں بہترین سرجری کی۔ آج میں بغیر کسی سہارے کے چل پھر رہا ہوں!'
  },
  'Zainab Bibi & Family': {
    name: 'زینب بی بی و اہلِ خانہ',
    role: 'بچوں کا شعبہ • بے بی حمزہ (2 سال) کی والدہ',
    age: 'کوٹ سلطان، لیہ',
    treatment: 'بچوں کے نمونیہ کی بحالی و علاج',
    recoveryTime: '5 دنوں میں مکمل صحتیابی',
    quote: 'ڈاکٹر عائشہ صدیقہ ضلع لیہ کے خاندانوں کے لیے نعمت ہیں۔ انہوں نے سینے کی شدید جکڑن میں ہمارے بچے کا نہایت شفیق انداز میں اور غیر ضروری ادویات کے بغیر کامیاب علاج کیا۔'
  }
};

function getCookieLang() {
  const m = document.cookie.match(/(?:^|;\s*)hc_lang=(en|ur)/);
  return m ? m[1] : null;
}

window.currentSiteLanguage = localStorage.getItem('health_care_lang') || getCookieLang() || 'en';

window.t = function(key, fallback = '') {
  const lang = window.currentSiteLanguage === 'ur' ? 'ur' : 'en';
  return (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) || (TRANSLATIONS.en && TRANSLATIONS.en[key]) || fallback;
};

/**
 * Switch Website Language & RTL/LTR Layout
 * @param {'en'|'ur'} lang
 * @param {boolean} showNotification
 */
window.setLanguage = function(lang, showNotification = false) {
  if (lang !== 'en' && lang !== 'ur') lang = 'en';
  const prevLang = window.currentSiteLanguage;
  window.currentSiteLanguage = lang;
  localStorage.setItem('health_care_lang', lang);
  document.cookie = `hc_lang=${lang}; path=/; max-age=31536000; SameSite=Lax`;

  // Update HTML attributes for complete RTL / LTR
  document.documentElement.lang = lang;
  document.documentElement.dir = (lang === 'ur') ? 'rtl' : 'ltr';

  if (lang === 'ur') {
    document.body.classList.add('lang-ur');
  } else {
    document.body.classList.remove('lang-ur');
  }

  // If on a server-rendered Node subpage (not landing page), reload when user explicitly switches or SSR lang mismatches stored lang
  if (document.documentElement.dataset.ssrMultipage === '1') {
    if ((showNotification && prevLang !== lang) || (window.__hcSSRlang && window.__hcSSRlang !== lang)) {
      window.location.reload();
      return;
    }
  }

  const isUr = (lang === 'ur');
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;

  // Update button label & dropdown checks
  const langBtnText = document.getElementById('lang-btn-text');
  if (langBtnText) langBtnText.textContent = dict.lang_btn;

  const mobileLangBtnText = document.getElementById('mobile-lang-btn-text');
  if (mobileLangBtnText) mobileLangBtnText.textContent = isUr ? 'زبان' : 'Language';

  const mobileLangBadge = document.getElementById('mobile-lang-badge');
  if (mobileLangBadge) mobileLangBadge.textContent = isUr ? 'اردو' : 'English';

  document.querySelectorAll('.lang-check-en').forEach(el => el.classList.toggle('hidden', isUr));
  document.querySelectorAll('.lang-check-ur').forEach(el => el.classList.toggle('hidden', !isUr));

  // Translate all [data-i18n] elements
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  // Translate all [data-i18n-placeholder] inputs & textareas
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (dict[key]) {
      el.setAttribute('placeholder', dict[key]);
    }
  });

  // Translate Select Dropdown Options
  const qbDept = document.getElementById('qb-department');
  if (qbDept && qbDept.options.length >= 7) {
    qbDept.options[0].text = dict.qb_dept_all;
    qbDept.options[1].text = dict.qb_dept_cardio;
    qbDept.options[2].text = dict.qb_dept_neuro;
    qbDept.options[3].text = dict.qb_dept_peds;
    qbDept.options[4].text = dict.qb_dept_ortho;
    qbDept.options[5].text = dict.qb_dept_derma;
    qbDept.options[6].text = dict.qb_dept_general;
  }

  const modalDept = document.getElementById('modal-department');
  if (modalDept && modalDept.options.length >= 6) {
    modalDept.options[0].text = dict.qb_dept_cardio;
    modalDept.options[1].text = dict.qb_dept_neuro;
    modalDept.options[2].text = dict.qb_dept_peds;
    modalDept.options[3].text = dict.qb_dept_ortho;
    modalDept.options[4].text = dict.qb_dept_derma;
    modalDept.options[5].text = dict.qb_dept_general;
  }

  const fbDept = document.getElementById('fb-dept');
  if (fbDept && fbDept.options.length >= 5) {
    fbDept.options[0].text = isUr ? 'جنرل میڈیسن' : 'General Medicine';
    fbDept.options[1].text = dict.tab_cardiology;
    fbDept.options[2].text = dict.tab_orthopedics;
    fbDept.options[3].text = dict.tab_pediatrics;
    fbDept.options[4].text = dict.stories_tab_tele;
  }

  const fbRating = document.getElementById('fb-rating');
  if (fbRating && fbRating.options.length >= 5) {
    fbRating.options[0].text = isUr ? '5 ستارے — بہترین' : '5 Stars — Excellent';
    fbRating.options[1].text = isUr ? '4 ستارے — بہت اچھا' : '4 Stars — Very Good';
    fbRating.options[2].text = isUr ? '3 ستارے — اچھا' : '3 Stars — Good';
    fbRating.options[3].text = isUr ? '2 ستارے — مناسب' : '2 Stars — Fair';
    fbRating.options[4].text = isUr ? '1 ستارہ — بہتری کی گنجائش' : '1 Star — Needs Improvement';
  }

  const regGender = document.getElementById('reg-gender');
  if (regGender && regGender.options.length >= 3) {
    regGender.options[0].text = isUr ? 'مرد' : 'Male';
    regGender.options[1].text = isUr ? 'خاتون' : 'Female';
    regGender.options[2].text = isUr ? 'دیگر' : 'Other';
  }

  const regBlood = document.getElementById('reg-blood');
  if (regBlood && regBlood.options.length >= 1) {
    regBlood.options[0].text = isUr ? 'منتخب کریں' : 'Select';
  }

  // Refresh dynamic doctor dropdowns & grids
  const docSelect = document.getElementById('qb-doctor');
  if (docSelect && typeof window.updateDoctorDropdown === 'function') {
    window.updateDoctorDropdown(docSelect, qbDept ? qbDept.value : 'all');
  }
  const modalDocSelect = document.getElementById('modal-doctor');
  if (modalDocSelect && typeof window.updateDoctorDropdown === 'function') {
    window.updateDoctorDropdown(modalDocSelect, modalDept ? modalDept.value : 'all');
  }
  if (typeof window.renderDoctorsGrid === 'function') {
    window.renderDoctorsGrid(window.currentDoctorFilter || 'all');
  }
  if (typeof window.renderTestimonialsList === 'function') {
    window.renderTestimonialsList(window.currentTestimonialDept || 'all');
  }

  // Close dropdown menus
  const desktopMenu = document.getElementById('lang-dropdown-menu');
  if (desktopMenu) desktopMenu.classList.add('hidden');
  const desktopChevron = document.getElementById('lang-chevron');
  if (desktopChevron) desktopChevron.classList.remove('rotate-180');

  const mobileMenu = document.getElementById('mobile-lang-dropdown-menu');
  if (mobileMenu) mobileMenu.classList.add('hidden');
  const mobileChevron = document.getElementById('mobile-lang-chevron');
  if (mobileChevron) mobileChevron.classList.remove('rotate-180');

  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }

  if (showNotification && typeof window.showToast === 'function') {
    const msg = isUr
      ? 'ویب سائٹ کی زبان اردو نستعلیق میں تبدیل کر دی گئی ہے۔'
      : 'Website language switched to English.';
    window.showToast(isUr ? 'زبان تبدیل' : 'Language Changed', msg, 'success');
  }
};

/**
 * Initialize Language Switcher Dropdown Listeners
 */
window.initializeLanguageSwitcher = function() {
  const toggleBtn = document.getElementById('lang-toggle-btn');
  const menu = document.getElementById('lang-dropdown-menu');
  const chevron = document.getElementById('lang-chevron');

  if (toggleBtn && menu) {
    toggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isHidden = menu.classList.contains('hidden');
      if (isHidden) {
        menu.classList.remove('hidden');
        if (chevron) chevron.classList.add('rotate-180');
      } else {
        menu.classList.add('hidden');
        if (chevron) chevron.classList.remove('rotate-180');
      }
    });

    document.addEventListener('click', (e) => {
      if (!toggleBtn.contains(e.target) && !menu.contains(e.target)) {
        menu.classList.add('hidden');
        if (chevron) chevron.classList.remove('rotate-180');
      }
    });
  }

  const mobileToggleBtn = document.getElementById('mobile-lang-toggle-btn');
  const mobileMenu = document.getElementById('mobile-lang-dropdown-menu');
  const mobileChevron = document.getElementById('mobile-lang-chevron');

  if (mobileToggleBtn && mobileMenu) {
    mobileToggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isHidden = mobileMenu.classList.contains('hidden');
      if (isHidden) {
        mobileMenu.classList.remove('hidden');
        if (mobileChevron) mobileChevron.classList.add('rotate-180');
      } else {
        mobileMenu.classList.add('hidden');
        if (mobileChevron) mobileChevron.classList.remove('rotate-180');
      }
    });
  }

  setLanguage(window.currentSiteLanguage, false);
};
