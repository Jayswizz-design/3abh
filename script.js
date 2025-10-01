// Simple interactions: mobile nav toggle, form handling and tiny UX touches.

document.addEventListener('DOMContentLoaded', function () {
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.querySelector('.nav-links');
  navToggle && navToggle.addEventListener('click', () => {
    navLinks.style.display = (navLinks.style.display === 'block') ? '' : 'block';
  });

  // Quote button scroll
  const quoteBtn = document.getElementById('quoteBtn');
  quoteBtn && quoteBtn.addEventListener('click', () => {
    document.getElementById('quote').scrollIntoView({ behavior: 'smooth' });
  });

  // Form submit: simple client-only demo; replace with actual endpoint
  const form = document.getElementById('quoteForm');
  const status = document.getElementById('formStatus');
  form && form.addEventListener('submit', function (e) {
    e.preventDefault();
    status.textContent = 'Sending...';

    // gather data
    const data = {
      service: form.service.value,
      name: form.name.value,
      email: form.email.value,
      message: form.message.value
    };

    // Demo: emulate network latency then show success
    setTimeout(() => {
      status.textContent = 'Thanks — your request has been received. We will contact you shortly.';
      form.reset();
    }, 900);

    // If you have a server API, replace the timeout with a fetch:
    // fetch('/api/quote', { method:'POST', body: JSON.stringify(data), headers:{'Content-Type':'application/json'} })
    //   .then(r=>r.json()).then(res=>{ status.textContent = 'Submitted'; form.reset(); })
    //   .catch(err=>{ status.textContent = 'Failed to submit, please try again'; console.error(err) })
  });

  // Reset button
  const resetBtn = document.getElementById('resetBtn');
  resetBtn && resetBtn.addEventListener('click', () => {
    form.reset();
    status.textContent = '';
  });
});
