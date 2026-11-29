(function () {
  const $ = (id) => document.getElementById(id);
  const bill = $('bill'), tip = $('tip'), tipOut = $('tipOut'), people = $('people');
  const chips = document.querySelectorAll('.chip');
  const fmt = (n) => (isFinite(n) ? n.toFixed(2) : '0.00');

  function setTip(v) {
    tip.value = v;
    tipOut.textContent = v + '%';
    chips.forEach(c => c.classList.toggle('active', Number(c.dataset.tip) === Number(v)));
    calc();
  }

  function calc() {
    const b = parseFloat(bill.value) || 0;
    const t = Number(tip.value) / 100;
    let p = parseInt(people.value, 10);
    if (!p || p < 1) p = 1;
    const tipAmt = b * t;
    const total = b + tipAmt;
    $('tipAmt').textContent = fmt(tipAmt);
    $('total').textContent = fmt(total);
    $('perPerson').textContent = fmt(total / p);
  }

  chips.forEach(c => c.addEventListener('click', () => setTip(c.dataset.tip)));
  tip.addEventListener('input', () => setTip(tip.value));
  bill.addEventListener('input', calc);
  people.addEventListener('input', calc);
  $('minus').addEventListener('click', () => { people.value = Math.max(1, (parseInt(people.value, 10) || 1) - 1); calc(); });
  $('plus').addEventListener('click', () => { people.value = Math.min(99, (parseInt(people.value, 10) || 1) + 1); calc(); });

  $('lang').addEventListener('click', () => {
    const ar = document.documentElement.dataset.lang !== 'ar';
    document.documentElement.dataset.lang = ar ? 'ar' : 'en';
    document.documentElement.lang = ar ? 'ar' : 'en';
    document.documentElement.dir = ar ? 'rtl' : 'ltr';
    $('lang').textContent = ar ? 'English' : 'العربية';
  });

  calc();
})();
