const translations = {
  pt: {
    title: 'EasyB1B2',
    subtitle: 'Aplique para o visto B1/B2 sem advogado, sem confusão e sem erros.',
    desc: 'Guia passo a passo + formulário inteligente + PDF final pronto.',
    start: 'Começar Agora'
  },
  en: {
    title: 'EasyB1B2',
    subtitle: 'Apply for B1/B2 without a lawyer, without confusion and without errors.',
    desc: 'Step-by-step guide + smart form + ready PDF.',
    start: 'Get Started'
  },
  es: {
    title: 'EasyB1B2',
    subtitle: 'Solicita la visa B1/B2 sin abogado, sin confusión y sin errores.',
    desc: 'Guía paso a paso + formulario inteligente + PDF listo.',
    start: 'Comenzar'
  }
};

function setLang(lang) {
  if (!translations[lang]) return;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang][key]) el.textContent = translations[lang][key];
  });

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.setAttribute('aria-pressed', btn.getAttribute('data-lang') === lang ? 'true' : 'false');
  });

  try {
    localStorage.setItem('easyb1b2_lang', lang);
  } catch (e) {
    // localStorage may be unavailable in some environments
  }
}

// Initialize language on load using saved preference or default
document.addEventListener('DOMContentLoaded', function() {
  const saved = (function() {
    try { return localStorage.getItem('easyb1b2_lang'); } catch (e) { return null; }
  })() || 'pt';
  setLang(saved);
});