# Validação

- Física: `node --test tests/vdw-maxwell.test.mjs` passou para `t = 0,85`, `0,90`, `0,95` e `0,99`; em `0,90`, os valores concordam com `slides/capitulo-04/page_11.html` (`p_eq = 0,647`) e com a regra das áreas iguais da página 13. `t ≥ 1` retorna sem patamar.
- Conteúdo: `npm run check` passou; `node --check scripts/build-capitulo-04-shells.mjs` e `git diff --check` passaram.
- Regressões relacionadas: `npm run test:seo` passou (12/12) e `npm run test:analytics` passou (22/22). O verificador de segurança em modo `worktree` passou, com 16 arquivos inspecionados e nenhum gatilho sensível.
- Regeneração: execução do gerador em cópia temporária produziu 21 páginas; a atividade e seu CSS apareceram somente em `page_13.html`.
- Navegador local: Chromium headless em 1440×900 e 390×844 confirmou entrada pela página 9, presets, linha visível/oculta, navegação à página 13, dica, solução e limites do novo cartão. Capturas: `/private/tmp/termo-vdw-{desktop,mobile}-{simulator,exercise}.png`.
- No celular, o terceiro botão e o contêiner do gráfico ficaram dentro da viewport; o gráfico passou a rolar internamente. No desktop, o CSS preexistente do corpo da página 13 ainda reporta `scrollWidth` 1476 para viewport de 1440, mas o novo cartão termina em 1378 e não é a origem desse excedente.
- WebKit local não iniciou por incompatibilidade de framework do macOS; a verificação móvel foi feita com viewport de celular no Chromium. A prévia do Codex falhou ao iniciar o helper. Recursos externos foram bloqueados no teste local; por isso MathJax preexistente aparece como texto-fonte nas capturas, sem evidência sobre seu comportamento em produção.
- Sem publicação nesta Change; smoke e medição de uso pós-publicação ainda pendentes.
- Correção de prévia local: o módulo ES era bloqueado em `file://`; a matemática agora é carregada como script clássico. O teste local com Chromium confirmou em 1440×900 e 390×844 a abertura direta do arquivo, o cálculo do patamar, os presets e o link para a página 13, sem erros de página. O fluxo HTTP completo também passou novamente nos dois tamanhos após a correção. O controle do navegador do Codex não iniciou nesta sessão.
