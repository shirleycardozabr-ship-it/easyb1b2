const translations = {
  pt: {
    title: 'EasyB1B2',
    subtitle: 'Aplique para o visto B1/B2 sem advogado, sem confusão e sem erros.',
    desc: 'Guia passo a passo + formulário inteligente + PDF final pronto.',
    start: 'Começar Agora',
    form_title: 'Formulário',
    form_desc: 'Preencha os dados para gerar o PDF do pedido.',
    form_name: 'Nome completo',
    form_email: 'E-mail',
    form_passport: 'Número do passaporte',
    save_continue: 'Salvar e continuar',
    back: 'Voltar',
    form_invalid: 'Existem campos inválidos. Por favor verifique.',
    error_required: 'Este campo é obrigatório.',
    error_email: 'Por favor insira um e-mail válido.',
    error_passport: 'Número de passaporte inválido (6–9 caracteres alfanuméricos).',
    data_saved: 'Dados salvos. Redirecionando...',
    no_data: 'Nenhum dado encontrado. Preencha o formulário.',
    preparing_print: 'Preparando para imprimir...'
  },
  en: {
    title: 'EasyB1B2',
    subtitle: 'Apply for B1/B2 without a lawyer, without confusion and without errors.',
    desc: 'Step-by-step guide + smart form + ready PDF.',
    start: 'Get Started',
    form_title: 'Form',
    form_desc: 'Fill in details to generate the application PDF.',
    form_name: 'Full name',
    form_email: 'Email',
    form_passport: 'Passport number',
    save_continue: 'Save and continue',
    back: 'Back',
    form_invalid: 'There are invalid fields. Please check.',
    error_required: 'This field is required.',
    error_email: 'Please enter a valid email address.',
    error_passport: 'Invalid passport number (6–9 alphanumeric characters).',
    data_saved: 'Data saved. Redirecting...',
    no_data: 'No data found. Please fill the form.',
    preparing_print: 'Preparing to print...'
  },
  es: {
    title: 'EasyB1B2',
    subtitle: 'Solicita la visa B1/B2 sin abogado, sin confusión y sin errores.',
    desc: 'Guía paso a paso + formulario inteligente + PDF listo.',
    start: 'Comenzar',
    form_title: 'Formulario',
    form_desc: 'Complete los datos para generar el PDF de la solicitud.',
    form_name: 'Nombre completo',
    form_email: 'Correo electrónico',
    form_passport: 'Número de pasaporte',
    save_continue: 'Guardar y continuar',
    back: 'Volver',
    form_invalid: 'Hay campos inválidos. Por favor verifique.',
    error_required: 'Este campo es obligatorio.',
    error_email: 'Por favor ingrese un correo electrónico válido.',
    error_passport: 'Número de pasaporte inválido (6–9 caracteres alfanuméricos).',
    data_saved: 'Datos guardados. Redirigiendo...',
    no_data: 'No se encontraron datos. Complete el formulario.',
    preparing_print: 'Preparando para imprimir...'
  }
};

let currentLang = 'pt';

function t(key) {
  if (!currentLang || !translations[currentLang]) return key;
  return translations[currentLang][key] || key;
}

function setLang(lang) {
  if (!translations[lang]) return;
  currentLang = lang;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang][key]) el.textContent = translations[lang][key];
  });

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.setAttribute('aria-pressed', btn.getAttribute('data-lang') === lang ? 'true' : 'false');
  });

  try { localStorage.setItem('easyb1b2_lang', lang); } catch (e) { }
}

// Initialize language on load using saved preference or default
document.addEventListener('DOMContentLoaded', function() {
  const saved = (function() { try { return localStorage.getItem('easyb1b2_lang'); } catch (e) { return null; } })() || 'pt';
  setLang(saved);
  // Expose helper globally for other scripts
  window.t = t;
  window.getCurrentLang = () => currentLang;
});