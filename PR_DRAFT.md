Título sugerido: feat: adicionar scaffold do front-end com formulário e fluxo de resumo

Descrição curta:
Adiciona uma base inicial para o frontend do EasyB1B2: página inicial acessível, troca de idioma, formulário com validação e resumo com opção de imprimir (placeholder para PDF). Inclui instruções para rodar localmente.

Mudanças principais:
- `index.html` — landing responsiva e acessível (PT/EN/ES)
- `css/style.css` — tema e helpers de acessibilidade
- `js/app.js`, `js/lang.js`, `js/form.js` — comportamento e fluxo
- `form.html`, `summary.html` — fluxo de dados via `localStorage`
- `README.md` — instruções de uso local e próximos passos
- `package.json` — scripts para servidor local (ex: `npm start`)

Como testar localmente:
- Método rápido: abrir `index.html` diretamente
- Método recomendado: `python -m http.server 8000` e abrir `http://localhost:8000`

Notas:
- Ainda falta integração com backend / geração de PDF mais sofisticada.
- Sugestão futura: adicionar CI, linters e testes E2E.

Por favor revise e me diga se quer que eu crie o PR remoto (preciso de acesso ao repositório remoto) ou se quer que eu escreva a mensagem do PR para você colar no GitHub.