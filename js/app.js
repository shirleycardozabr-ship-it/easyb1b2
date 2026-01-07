document.addEventListener('DOMContentLoaded', function() {
  const startBtn = document.getElementById('start-btn');
  if (startBtn) startBtn.addEventListener('click', startApp);

  const langButtons = document.querySelectorAll('.lang-btn');
  langButtons.forEach(btn => btn.addEventListener('click', () => {
    setLang(btn.getAttribute('data-lang'));
    langButtons.forEach(b => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
  }));

  // Initialize language and accessibility state
  setLang('pt');
  langButtons.forEach(b => b.setAttribute('aria-pressed', b.getAttribute('data-lang') === 'pt' ? 'true' : 'false'));
});

function startApp() {
  const goToForm = () => { window.location.href = 'form.html'; };

  // If running from the file system, avoid fetch and just navigate
  if (location.protocol === 'file:') {
    goToForm();
    return;
  }

  // Otherwise try a HEAD request and fall back to navigation on network error
  fetch('form.html', { method: 'HEAD' }).then(resp => {
    if (resp.ok) goToForm();
    else showMessage('Formulário ainda não implementado.');
  }).catch(() => {
    // Network error or CORS — try navigating anyway (more reliable UX)
    goToForm();
  });
}

function showMessage(msg) {
  const status = document.getElementById('status');
  if (status) {
    status.textContent = msg;
  } else {
    // Fallback for older browsers or missing DOM
    alert(msg);
  }
}