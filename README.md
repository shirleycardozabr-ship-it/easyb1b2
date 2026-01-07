# EasyB1B2

Breve esqueleto para o front-end de uma ferramenta de apoio ao pedido de visto B1/B2.

## Como usar
- Abra `index.html` no navegador (duplo clique) para ver a página inicial.
- O formulário (`form.html`) ainda não está implementado — clicar em "Começar Agora" mostra uma mensagem de placeholder.

## Estrutura adicionada
- `index.html` — página inicial responsiva e acessível (PT/EN/ES).
- `css/style.css` — estilos básicos e responsivo.
- `js/app.js` — comportamento mínimo (navegação e binding de botões).
- `js/lang.js` — trocador simples de idiomas via `data-i18n`.
- `assets/` — pasta para imagens e PDFs.

## Como rodar localmente
- Sem instalar nada: abra `index.html` diretamente (duplo clique) para verificar layout e troca de idioma.
- Com Python (recomendado se quiser testar `fetch`):
  - `python -m http.server 8000` e abra `http://localhost:8000`.
- Com Node/npm (se você tiver Node):
  - Instale o servidor: `npm install --save-dev http-server`.
  - Inicie: `npm start` (usa o script `start` em `package.json`).

## Próximos passos sugeridos
- Implementar `form.html` com validação e geração de PDF. (Já implementei um placeholder com validação básica e fluxo para `summary.html`.)
- Adicionar testes automatizados se houver um build toolchain.

> Observação: veja `.github/copilot-instructions.md` para orientações do AI collaborator (adicionada automaticamente).