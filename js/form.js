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

  // Localize placeholders if t() is available
  if (window.t) {
    form.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (window.t(key)) el.setAttribute('placeholder', window.t(key));
    });
  }

  // Clear custom validity on input
  form.querySelectorAll('input').forEach(inp => {
    inp.addEventListener('input', () => inp.setCustomValidity(''));
  });

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    // Custom validation messages
    const name = form.fullName;
    const email = form.email;
    const passport = form.passport;

    if (!name.value.trim()) {
      name.setCustomValidity((window.t && window.t('error_required')) || 'Este campo é obrigatório.');
    }

    if (email.validity.typeMismatch || !email.value.trim()) {
      if (!email.value.trim()) email.setCustomValidity((window.t && window.t('error_required')) || 'Este campo é obrigatório.');
      else email.setCustomValidity((window.t && window.t('error_email')) || 'Por favor insira um e-mail válido.');
    }

    if (passport.validity.patternMismatch || passport.value.length < 6) {
      passport.setCustomValidity((window.t && window.t('error_passport')) || 'Número de passaporte inválido.');
    }

    // Use browser constraint validation to find first invalid
    if (!form.checkValidity()) {
      const invalid = form.querySelector(':invalid');
      if (invalid) {
        invalid.reportValidity();
        invalid.focus();
        if (status) status.textContent = (window.t && window.t('form_invalid')) || 'Existem campos inválidos. Por favor verifique.';
      }
      return;
    }

    const data = {
      fullName: form.fullName.value.trim(),
      email: form.email.value.trim(),
      passport: form.passport.value.trim()
    };

    localStorage.setItem('easyb1b2_form', JSON.stringify(data));
    if (status) status.textContent = (window.t && window.t('data_saved')) || 'Dados salvos. Redirecionando...';

    // Small delay to let screen readers pick up status
    setTimeout(() => window.location.href = 'summary.html', 300);
  });
});