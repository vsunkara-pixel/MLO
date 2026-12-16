// Mobile menu
const menuBtn = document.querySelector('.menu-btn');
const menu = document.getElementById('menu');
menuBtn.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  menu.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', 'false');
}));

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Mortgage calculator
const $ = id => document.getElementById(id);
const fmt = n => '$' + Math.round(n).toLocaleString('en-US');
function calc() {
  const price = +$('price').value || 0;
  const down = Math.min(Math.max(+$('down').value || 0, 0), 100);
  const rate = (+$('rate').value || 0) / 100 / 12;
  const n = (+$('term').value) * 12;
  const loan = price * (1 - down / 100);
  const pi = rate ? loan * rate / (1 - Math.pow(1 + rate, -n)) : loan / n;
  const tax = (+$('tax').value || 0) / 12;
  const ins = (+$('ins').value || 0) / 12;
  $('pi').textContent = fmt(pi);
  $('taxm').textContent = fmt(tax);
  $('insm').textContent = fmt(ins);
  $('loan').textContent = fmt(loan);
  $('total').textContent = fmt(pi + tax + ins);
}
document.querySelectorAll('#calc input, #calc select').forEach(el => el.addEventListener('input', calc));
calc();

// Lead form (posts to Formspree once YOUR_FORM_ID is replaced)
const form = document.getElementById('lead-form');
const status = document.getElementById('form-status');
form.addEventListener('submit', async e => {
  e.preventDefault();
  if (form.action.includes('YOUR_FORM_ID')) {
    status.className = 'form-status err';
    status.textContent = 'Form not connected yet. Please call or email directly.';
    return;
  }
  status.className = 'form-status';
  status.textContent = 'Sending...';
  try {
    const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
    if (!res.ok) throw new Error();
    form.reset();
    status.className = 'form-status ok';
    status.textContent = "Thanks! I'll be in touch within one business day.";
  } catch {
    status.className = 'form-status err';
    status.textContent = 'Something went wrong. Please call or email directly.';
  }
});
