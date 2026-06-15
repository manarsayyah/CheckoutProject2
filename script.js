

  let currentStep = 1;

  function goTo(step) {
    // Hide all screens
    document.querySelectorAll('[id^="screen-"]').forEach(el => el.style.display = 'none');

    if (step === 'success') {
      document.getElementById('screen-success').style.display = 'block';
      /*block make the block appear*/
      currentStep = 5;
      <!--find th step=sucesses and print it in the screen -->
    } else if (step === 'failure') {
      document.getElementById('screen-failure').style.display = 'block';
      currentStep = 5; 
      /*--show only wanted screeen*/

    } else {
      document.getElementById('screen-' + step).style.display = 'block';
      currentStep = step;
    }
/* in the update when we swithct to the other page it will be in the top and smooth*/
    updateSteps();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
/* هذه الخطوة عندما نكون في خطوة من الخوات السابق يكتب عليه انجز ويلي قدام بعد*/
  function updateSteps() {
    for (let i = 1; i <= 5; i++) {
      const tab = document.getElementById('step-tab-' + i);
      tab.classList.remove('active', 'done');
      if (i < currentStep) tab.classList.add('done');
      if (i === currentStep) tab.classList.add('active');
    }
  }

/* show  لاظهار الخطا */

  function setError(id, show) {
    const input = document.getElementById(id);
    const msg = document.getElementById('err-' + id);
    if (!input || !msg) return; /*اذا ما لاقى الid  ولا رسالة الخطا اوقف العملية فورا*/
    if (show) { input.classList.add('error'); msg.classList.add('show'); }
    else { input.classList.remove('error'); msg.classList.remove('show'); }
  }

  function val(id) { return document.getElementById(id).value.trim(); }

  // ── Validate Personal ─────────────────────────────────
  function validatePersonal() {
    let ok = true;

    const firstName = val('firstName');
    setError('firstName', !firstName);
    if (!firstName) ok = false;

    const lastName = val('lastName');
    setError('lastName', !lastName);
    if (!lastName) ok = false;

    const email = val('email');
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    setError('email', !emailOk);
    if (!emailOk) ok = false;

    const phone = val('phone');
    const phoneOk = phone.replace(/[\s\-\+\(\)]/g, '').length >= 7;
    setError('phone', !phoneOk);
    if (!phoneOk) ok = false;

    if (ok) goTo(3);
  }

  // ── Validate Address ──────────────────────────────────
  function validateAddress() {
    let ok = true;

    ['street', 'city', 'state'].forEach(id => {
      const v = val(id);
      setError(id, !v);
      if (!v) ok = false;
    });

    const zip = val('zip');
    const zipOk = /^\d{4,10}$/.test(zip.replace(/\s/g, ''));
    setError('zip', !zipOk);
    if (!zipOk) ok = false;

    const country = document.getElementById('country').value;
    setError('country', !country);
    if (!country) ok = false;

    if (ok) goTo(4);
  }
/*تحذف كل شيء ليس رقمًا.*/
  // ── Card Formatting ───────────────────────────────────
  function formatCard(input) {
    let v = input.value.replace(/\D/g, '').substring(0, 16);
    input.value = v.replace(/(.{4})/g, '$1 ').trim(); /*user may write it separate so this code wil make him far from each other ط مسافة بين الارقام كل اربع ارققاام*/
    /*type of card*/
    const brand = document.getElementById('cardBrand');
    if (v.startsWith('4')) brand.textContent = '💳';          // Visa 
    else if (/^5[1-5]/.test(v)) brand.textContent = '🔵';    // Mastercard يبدأ بـ 51 أو 52 أو 53 أو 54 أو 55.
    else if (/^3[47]/.test(v)) brand.textContent = '🟡';     // Amex يبدأ بـ 34 أو 37.
    else brand.textContent = '💳';
  }

  function formatExpiry(input) {
    let v = input.value.replace(/\D/g, '').substring(0, 4); /* لو المستخدم ما حط داش هوي بيحط حذف أي شيء ليس رقمًا the end of this row تسمح فقط بأول 4 أرقام.*/
    if (v.length >= 3) v = v.substring(0, 2) + '/' + v.substring(2);
    input.value = v;
  }
/*لسماح بالأرقام فقط.
✅ منع أكثر من 4 أرقام.
✅ إضافة / تلقائيًا بين الشهر والسنة.
✅ جعل المستخدم يكتب 1227 فتظهر له 12/27.*/

  // ── Submit Payment ────────────────────────────────────
  function submitPayment() {
    let ok = true;

    const cardName = val('cardName');
    setError('cardName', !cardName);
    if (!cardName) ok = false;

    const cardNum = val('cardNumber').replace(/\s/g, '');
    const cardOk = /^\d{16}$/.test(cardNum);
    setError('cardNumber', !cardOk);
    if (!cardOk) ok = false;

    const expiry = val('expiry');
    const expiryOk = /^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry);
    setError('expiry', !expiryOk);
    if (!expiryOk) ok = false;

    const cvv = val('cvv');
    const cvvOk = /^\d{3,4}$/.test(cvv);
    setError('cvv', !cvvOk);
    if (!cvvOk) ok = false;

    if (!ok) return;

    // Simulate loading
    const btn = document.getElementById('payBtn');
    btn.disabled = true;
    btn.innerHTML = '<span class="spinner"></span> Processing…';

    setTimeout(() => {
      btn.disabled = false;
      btn.innerHTML = 'Pay $185.76';

      // Simulate: fail if card starts with "0000", success otherwise
      const fails = val('cardNumber').startsWith('0000');
      if (fails) {
        goTo('failure');
      } else {
        const ref = 'ORD-' + Math.random().toString(36).substring(2, 8).toUpperCase();
        document.getElementById('orderRef').textContent = ref;
        goTo('success');
      }
    }, 2200);
  }

  function restart() {
    // Clear all inputs
    document.querySelectorAll('input, select').forEach(el => {
      if (el.type === 'checkbox') el.checked = el.defaultChecked;
      else el.value = '';
      el.classList.remove('error');
    });
    document.querySelectorAll('.err-msg').forEach(el => el.classList.remove('show'));
    goTo(1);
  }

  // Init
  updateSteps();
