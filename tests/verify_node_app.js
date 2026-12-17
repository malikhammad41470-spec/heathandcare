/**
 * Health and Care — End-to-End Node.js / Express + MySQL Integration Verification Suite
 */

const assert = require('assert');
const http = require('http');
const db = require('../config/database');
const app = require('../server');

function request(baseUrl, method, urlPath, { headers = {}, body = null } = {}) {
  return new Promise((resolve, reject) => {
    const u = new URL(urlPath, baseUrl);
    const req = http.request(
      u,
      {
        method,
        headers,
      },
      (res) => {
        const chunks = [];
        res.on('data', (c) => chunks.push(c));
        res.on('end', () => {
          const text = Buffer.concat(chunks).toString('utf8');
          const setCookies = res.headers['set-cookie'] || [];
          resolve({ status: res.statusCode, headers: res.headers, setCookies, text });
        });
      }
    );
    req.on('error', reject);
    if (body !== null) req.write(body);
    req.end();
  });
}

function mergeCookies(jar, setCookies) {
  for (const raw of setCookies) {
    const part = raw.split(';')[0];
    const eq = part.indexOf('=');
    if (eq > 0) {
      jar[part.slice(0, eq).trim()] = part.slice(eq + 1).trim();
    }
  }
}

function cookieHeader(jar) {
  return Object.entries(jar)
    .map(([k, v]) => `${k}=${v}`)
    .join('; ');
}

async function runTests() {
  const server = await new Promise((resolve) => {
    const s = app.listen(0, '127.0.0.1', () => resolve(s));
  });
  const port = server.address().port;
  const baseUrl = `http://127.0.0.1:${port}`;
  console.log(`Testing Health and Care Node.js server on ${baseUrl}`);

  try {
    // 1. Verify Public Pages render cleanly (English LTR)
    for (const p of ['/', '/about', '/services', '/doctors', '/appointments', '/contact', '/auth/login', '/auth/register']) {
      const r = await request(baseUrl, 'GET', p);
      assert.strictEqual(r.status, 200, `Expected 200 on ${p}, got ${r.status}`);
      assert(!r.text.includes('<?php'), `Found <?php in response of ${p}`);
    }
    console.log('✓ All public & auth HTML pages returned HTTP 200 without PHP');

    // 2. Verify Urdu Nastaleeq RTL Mode via hc_lang=ur cookie
    const urHome = await request(baseUrl, 'GET', '/', { headers: { Cookie: 'hc_lang=ur' } });
    assert.strictEqual(urHome.status, 200);
    assert(urHome.text.includes('lang="ur"') && urHome.text.includes('dir="rtl"'), 'Urdu RTL attributes missing on /');
    assert(urHome.text.includes('ہیلتھ اینڈ کیئر'), 'Urdu content missing on /');

    const urDocs = await request(baseUrl, 'GET', '/doctors', { headers: { Cookie: 'hc_lang=ur' } });
    assert.strictEqual(urDocs.status, 200);
    assert(urDocs.text.includes('dir="rtl"') && urDocs.text.includes('ہمارے ماہر ڈاکٹرز'), 'Urdu Doctors page failed');
    console.log('✓ Bilingual English LTR & Urdu Nastaleeq RTL verified');

    // 3. Verify Static Assets & Font Loading
    for (const asset of ['/css/custom.css', '/js/app.js', '/js/translations.js', '/fonts/NotoNastaliqUrdu-arabic.woff2', '/images/dr-tariq.jpg']) {
      const a = await request(baseUrl, 'GET', asset);
      assert.strictEqual(a.status, 200, `Asset ${asset} returned ${a.status}`);
    }
    // Verify private files are NOT publicly served
    for (const priv of ['/config/database.js', '/database/health_and_care.sql', '/server.js', '/package.json']) {
      const pRes = await request(baseUrl, 'GET', priv);
      assert.strictEqual(pRes.status, 404, `Private file ${priv} should be 404, got ${pRes.status}`);
    }
    console.log('✓ Static assets accessible & server/config files locked down');

    // 4. Verify CSRF & Public APIs (/api/csrf, /api/doctors, /api/feedback)
    const anonJar = {};
    const csrfRes = await request(baseUrl, 'GET', '/api/csrf');
    assert.strictEqual(csrfRes.status, 200);
    mergeCookies(anonJar, csrfRes.setCookies);
    const csrfData = JSON.parse(csrfRes.text);
    assert(csrfData.csrf_token && csrfData.logged_in === false);

    const docApi = await request(baseUrl, 'GET', '/api/doctors');
    assert.strictEqual(docApi.status, 200);
    const docJson = JSON.parse(docApi.text);
    assert(docJson.success && docJson.doctors.length >= 6);

    const fbApi = await request(baseUrl, 'GET', '/api/feedback');
    assert.strictEqual(fbApi.status, 200);
    assert(JSON.parse(fbApi.text).feedback.length >= 4);
    console.log('✓ API /api/csrf, /api/doctors, /api/feedback verified');

    // 5. Test Appointment Booking API + Conflict Detection + Cleanup
    const testDate = '2099-12-20';
    const apptPayload = JSON.stringify({
      csrf_token: csrfData.csrf_token,
      patient_name: 'Node Migration Test Patient',
      patient_email: 'nodetest.patient@example.com',
      patient_phone: '0300-9911223',
      patient_address: 'Kot Sultan',
      doctor_id: 'dr-muhammad-tariq',
      department: 'cardiology',
      visit_type: 'Hospital OPD (Kot Sultan)',
      appointment_date: testDate,
      appointment_time: '04:30 PM',
      message: 'Automated verification booking',
    });
    const book1 = await request(baseUrl, 'POST', '/api/appointments', {
      headers: { 'Content-Type': 'application/json', Cookie: cookieHeader(anonJar), 'X-CSRF-Token': csrfData.csrf_token },
      body: apptPayload,
    });
    assert.strictEqual(book1.status, 201, `Expected 201 booking, got ${book1.status}: ${book1.text}`);
    const book1Data = JSON.parse(book1.text);
    assert(book1Data.appointment?.appointmentId?.startsWith('HC-'));

    // Conflict check (same doctor, date, time -> 409)
    const bookDup = await request(baseUrl, 'POST', '/api/appointments', {
      headers: { 'Content-Type': 'application/json', Cookie: cookieHeader(anonJar), 'X-CSRF-Token': csrfData.csrf_token },
      body: apptPayload,
    });
    assert.strictEqual(bookDup.status, 409, `Expected 409 conflict, got ${bookDup.status}`);

    // Clean up test appointment
    await db.execute('DELETE FROM appointments WHERE id = ?', [book1Data.appointment.id]);
    console.log('✓ Appointment creation & 409 double-booking protection verified');

    // 6. Test RBAC Protection (anonymous user redirected from portals -> 302 /auth/login)
    for (const privUrl of ['/patient/dashboard', '/doctor/dashboard', '/admin/dashboard']) {
      const redir = await request(baseUrl, 'GET', privUrl);
      assert.strictEqual(redir.status, 302, `Expected 302 redirect for anon on ${privUrl}, got ${redir.status}`);
      assert(redir.headers.location.includes('/auth/login'));
    }
    console.log('✓ RBAC anonymous protection verified');

    // 7. Test Patient Registration, Login, Patient Dashboard, Logout & Cleanup
    const patJar = {};
    const c2 = await request(baseUrl, 'GET', '/api/csrf');
    mergeCookies(patJar, c2.setCookies);
    const patCsrf = JSON.parse(c2.text).csrf_token;
    const testEmail = `test.pat.${Date.now()}@example.com`;
    const regRes = await request(baseUrl, 'POST', '/api/auth/register', {
      headers: { 'Content-Type': 'application/json', Cookie: cookieHeader(patJar) },
      body: JSON.stringify({
        csrf_token: patCsrf,
        full_name: 'Test Node Patient',
        email: testEmail,
        phone: '0300-7788990',
        gender: 'Male',
        password: 'Password123',
        confirm_password: 'Password123',
      }),
    });
    assert.strictEqual(regRes.status, 201, `Expected 201 register, got ${regRes.status}: ${regRes.text}`);
    mergeCookies(patJar, regRes.setCookies);
    const patDash = await request(baseUrl, 'GET', '/patient/dashboard', { headers: { Cookie: cookieHeader(patJar) } });
    assert.strictEqual(patDash.status, 200);
    assert(patDash.text.includes('Test Node Patient'));
    // Clean up synthetic test user (cascade deletes patient row)
    await db.execute('DELETE FROM users WHERE email = ?', [testEmail]);
    console.log('✓ Patient registration + session dashboard verified');

    // 8. Test Seeded Doctor Login (PHP $2y$ BCRYPT compatibility!) + Doctor Dashboard
    const docJar = {};
    const c3 = await request(baseUrl, 'GET', '/api/csrf');
    mergeCookies(docJar, c3.setCookies);
    const docCsrf = JSON.parse(c3.text).csrf_token;
    const docLogin = await request(baseUrl, 'POST', '/api/auth/login', {
      headers: { 'Content-Type': 'application/json', Cookie: cookieHeader(docJar) },
      body: JSON.stringify({
        csrf_token: docCsrf,
        identifier: 'dr.tariq@healthandcare.pk',
        password: 'Doctor@123',
        role_tab: 'staff',
      }),
    });
    assert.strictEqual(docLogin.status, 200, `Doctor login failed: ${docLogin.text}`);
    mergeCookies(docJar, docLogin.setCookies);
    const docDash = await request(baseUrl, 'GET', '/doctor/dashboard', { headers: { Cookie: cookieHeader(docJar) } });
    assert.strictEqual(docDash.status, 200);
    assert(docDash.text.includes('Prof. Dr. Muhammad Tariq'));
    // Ensure Doctor cannot access Admin dashboard
    const docToAdmin = await request(baseUrl, 'GET', '/admin/dashboard', { headers: { Cookie: cookieHeader(docJar) } });
    assert.strictEqual(docToAdmin.status, 302);
    console.log('✓ Seeded Doctor login ($2y$ hash) + Doctor dashboard + RBAC verified');

    // 9. Test Seeded Admin Login + All Admin Control Center Pages
    const admJar = {};
    const c4 = await request(baseUrl, 'GET', '/api/csrf');
    mergeCookies(admJar, c4.setCookies);
    const admCsrf = JSON.parse(c4.text).csrf_token;
    const admLogin = await request(baseUrl, 'POST', '/api/auth/login', {
      headers: { 'Content-Type': 'application/json', Cookie: cookieHeader(admJar) },
      body: JSON.stringify({
        csrf_token: admCsrf,
        identifier: 'admin@healthandcare.pk',
        password: 'Admin@123',
        role_tab: 'staff',
      }),
    });
    assert.strictEqual(admLogin.status, 200, `Admin login failed: ${admLogin.text}`);
    mergeCookies(admJar, admLogin.setCookies);
    for (const admUrl of ['/admin/dashboard', '/admin/appointments', '/admin/doctors', '/admin/patients', '/admin/messages', '/admin/content']) {
      const aRes = await request(baseUrl, 'GET', admUrl, { headers: { Cookie: cookieHeader(admJar) } });
      assert.strictEqual(aRes.status, 200, `Admin route ${admUrl} failed with ${aRes.status}`);
    }
    console.log('✓ Seeded Admin login + all 6 Admin Center pages verified');

    // 10. Test Contact Form API + DB insertion + cleanup
    const c5 = await request(baseUrl, 'GET', '/api/csrf');
    const cJar = {};
    mergeCookies(cJar, c5.setCookies);
    const cCsrf = JSON.parse(c5.text).csrf_token;
    const subj = `NodeVerify_${Date.now()}`;
    const contactRes = await request(baseUrl, 'POST', '/api/contact', {
      headers: { 'Content-Type': 'application/json', Cookie: cookieHeader(cJar) },
      body: JSON.stringify({
        csrf_token: cCsrf,
        sender_name: 'Verification Tester',
        sender_email: 'verify@example.com',
        sender_phone: '0300-1112233',
        subject: subj,
        message: 'Testing Node contact endpoint.',
      }),
    });
    assert.strictEqual(contactRes.status, 201);
    const savedMsg = await db.queryOne('SELECT id FROM contact_messages WHERE subject = ?', [subj]);
    assert(savedMsg, 'Contact message not persisted in MySQL');
    await db.execute('DELETE FROM contact_messages WHERE id = ?', [savedMsg.id]);
    console.log('✓ Contact form submission & MySQL persistence verified');

    console.log('\nALL NODE.JS + MYSQL INTEGRATION CHECKS PASSED CLEANLY!');
  } finally {
    server.close();
    await db.pool.end();
  }
}

runTests().catch((err) => {
  console.error('TEST FAILED:', err);
  process.exit(1);
});
