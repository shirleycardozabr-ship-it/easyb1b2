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
  // For scaffold: navigate to form.html if it exists, otherwise show an accessible message
  fetch('form.html', { method: 'HEAD' }).then(resp => {
    if (resp.ok) window.location.href = 'form.html';
    else showMessage('Formulário ainda não implementado.');
  }).catch(() => showMessage('Formulário ainda não implementado.'));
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