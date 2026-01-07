document.addEventListener('DOMContentLoaded', function() {
  const form = document.getElementById('visa-form');
  const status = document.getElementById('form-status');

  if (!form) return;

  // Populate form if data exists
  const existing = JSON.parse(localStorage.getItem('easyb1b2_form') || '{}');
  if (existing) {
    if (existing.fullName) form.fullName.value = existing.fullName;
    if (existing.email) form.email.value = existing.email;
    if (existing.passport) form.passport.value = existing.passport;
  }

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    // Use browser constraint validation to find first invalid
    if (!form.checkValidity()) {
      const invalid = form.querySelector(':invalid');
      if (invalid) {
        invalid.focus();
        if (status) status.textContent = 'Existem campos inválidos. Por favor verifique.';
      }
      return;
    }

    const data = {
      fullName: form.fullName.value.trim(),
      email: form.email.value.trim(),
      passport: form.passport.value.trim()
    };

    localStorage.setItem('easyb1b2_form', JSON.stringify(data));
    if (status) status.textContent = 'Dados salvos. Redirecionando...';

    // Small delay to let screen readers pick up status
    setTimeout(() => window.location.href = 'summary.html', 300);
  });
});