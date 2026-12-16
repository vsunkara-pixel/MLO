// Multi-step pre-approval intake form
const form = document.getElementById('pa-form');
const steps = [...form.querySelectorAll('.pa-step')];
const dots = [...document.querySelectorAll('.pa-progress li')];
const back = document.getElementById('pa-back');
const next = document.getElementById('pa-next');
const submit = document.getElementById('pa-submit');
const errorBox = document.getElementById('pa-error');
const statusBox = document.getElementById('pa-status');
let current = 0;

const fmt = n => '$' + Math.round(n).toLocaleString('en-US');
const isRefi = () => /refinance/i.test(form.loan_purpose.value);

function show(i) {
  steps.forEach((s, n) => s.classList.toggle('active', n === i));
  dots.forEach((d, n) => { d.classList.toggle('active', n === i); d.classList.toggle('done', n < i); });
  back.hidden = i === 0;
  next.hidden = i === steps.length - 1;
  submit.hidden = i !== steps.length - 1;
  errorBox.textContent = '';
  if (i === steps.length - 1) buildReview();
  current = i;
  form.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function validStep(i) {
  const fields = [...steps[i].querySelectorAll('input, select, textarea')];
  for (const f of fields) {
    if (!f.checkValidity()) {
      errorBox.textContent = 'Please complete: ' + (f.closest('label')?.firstChild?.textContent.trim() || 'required fields');
      f.focus();
      return false;
    }
  }
  return true;
}

next.addEventListener('click', () => { if (validStep(current)) show(current + 1); });
back.addEventListener('click', () => show(current - 1));

// Purchase vs refinance labels, and loan-to-value hint
function updateProperty() {
  const refi = isRefi();
  document.querySelectorAll('.lbl-purchase').forEach(e => e.hidden = refi);
  document.querySelectorAll('.lbl-refi').forEach(e => e.hidden = !refi);
  const price = +document.getElementById('pa-price').value;
  const second = +document.getElementById('pa-down').value;
  const hint = document.getElementById('pa-ltv');
  if (!price) { hint.textContent = ''; return; }
  const loan = refi ? second : price - second;
  const pct = (second / price) * 100;
  hint.textContent = refi
    ? `Estimated loan-to-value: ${(loan / price * 100).toFixed(1)}%`
    : `Down payment: ${pct.toFixed(1)}% · Estimated loan amount: ${fmt(Math.max(loan, 0))}`;
}
form.loan_purpose.addEventListener('change', updateProperty);
document.getElementById('pa-price').addEventListener('input', updateProperty);
document.getElementById('pa-down').addEventListener('input', updateProperty);

// Review screen
const money = new Set(['price', 'down_payment', 'annual_income', 'monthly_debts', 'assets']);
function buildReview() {
  const dl = document.getElementById('pa-review');
  dl.innerHTML = '';
  steps.slice(0, -1).forEach(step => {
    step.querySelectorAll('label').forEach(label => {
      const f = label.querySelector('input, select, textarea');
      if (!f || !f.name || !f.value) return;
      const visibleSpan = [...label.querySelectorAll('span')].find(s => !s.hidden);
      const name = visibleSpan ? visibleSpan.textContent : label.firstChild.textContent.trim();
      const dt = document.createElement('dt'); dt.textContent = name;
      const dd = document.createElement('dd'); dd.textContent = money.has(f.name) ? fmt(+f.value) : f.value;
      const row = document.createElement('div'); row.append(dt, dd); dl.append(row);
    });
  });
}

// Submit to Formspree
form.addEventListener('submit', async e => {
  e.preventDefault();
  if (!validStep(current)) return;
  if (form.action.includes('YOUR_FORM_ID')) {
    statusBox.className = 'form-status err';
    statusBox.textContent = 'This form is not connected yet. Please call (484) 636-6268 or email vr@ensurehomeloans.com.';
    return;
  }
  submit.disabled = true;
  statusBox.className = 'form-status';
  statusBox.textContent = 'Sending...';
  try {
    const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
    if (!res.ok) throw new Error();
    form.hidden = true;
    document.querySelector('.pa-progress').hidden = true;
    document.getElementById('pa-done').hidden = false;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } catch {
    submit.disabled = false;
    statusBox.className = 'form-status err';
    statusBox.textContent = 'Something went wrong. Please call (484) 636-6268 or email vr@ensurehomeloans.com.';
  }
});
