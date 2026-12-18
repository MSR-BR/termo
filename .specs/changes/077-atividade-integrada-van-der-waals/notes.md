# Notas e medição

Fonte da prioridade: relatório de passagem `TERMO-relatorio-de-passagem.md` da conversa de Divulgação. O capítulo canônico usa `t = T/T_c`, `p = P/P_c`, `v = V/V_c`, `p_eq` e as interseções externas `v_l`, `v_g`. A integral de pressão menos o patamar entre esses volumes deve ser nula. O ramo central de inclinação positiva não é fase homogênea estável.

Baseline citado pelo relatório: 319 usuários ativos, 62 inícios de capítulo por 36 usuários e 44 aberturas de simulador por 30 usuários entre 17/11 e 14/12/2026. São grupos que podem se sobrepor; abertura não comprova manipulação do simulador. O recorte histórico de exercícios não comprova uso recente da nova questão.

Eventos existentes úteis: `chapter_start`, `simulator_open_click`, `simulator_page_open`/`simulator_start`, `exercise_generate_click` e `exercise_generate_success`, com contexto de página e simulador. Após publicação, comparar janelas equivalentes e observar entradas na seção 4.5, aberturas do S05, visitas à seção 4.7 e geração de exercício. Os eventos atuais não medem clique nos presets, leitura da dica/solução nem resposta à questão revisada; não inferir conclusão de aprendizagem.

A conexão de consulta GA4 disponível nesta sessão retornou `INVALID_ARGUMENT` inclusive ao listar propriedades; não há leitura recente confirmada. Manter a avaliação quantitativa na fila após acesso funcional e publicação.

Pó Mágico consultado: `v20261209.001`, origem local e `origin/main` sincronizados, checkpoint Change; delta adotado: Change isolada, preservação do checkout canônico sujo, critérios e evidência separados. Não existe `.specs/project-state.md`; nenhum arquivo de memória novo foi criado. Branch de trabalho: `codex/atividade-vdw-integrada` baseada em `origin/main` (`0f5f6f8`).

Demais prioridades do relatório permanecem na fila: passagem leitura→prática em Gibbs/Helmholtz, outros simuladores, PDF e simulados.
