<!-- Por favor use este template ao abrir PRs -->

### O que foi feito
- Scaffold inicial do frontend: `index.html`, `form.html`, `summary.html`.
- Estilos profissionais em `css/style.css` (inclui melhorias de acessibilidade).
- Comportamento JavaScript em `js/app.js`, `js/lang.js`, `js/form.js`.
- Scripts de execução local documentados em `README.md`.

### Como testar
1. Abrir `index.html` diretamente ou executar um servidor estático (ex: `python -m http.server 8000`).
2. Verificar troca de idioma, fluxo "Começar Agora" → formulário → resumo.
3. Testar validação do formulário e impressão (comando de impressão do navegador).

### Observações
- Ainda falta geração real de PDF; atualmente `summary.html` usa `window.print()` como placeholder.
- Repositório inicial sem CI; sugerir adicionar testes e linting em PRs futuros.

### Checklist
- [x] Mudanças pequenas e reversíveis
- [x] Adicionei README com instruções locais
- [ ] Incluir testes automatizados (pendente)
