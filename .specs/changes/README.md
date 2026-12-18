# Roadmap canônico de Changes do TERMO

Referência: `TERMO_CHANGE_PROGRAM.md`.

## Numeração

Antes de criar uma Change, inspecione este roadmap, `.specs/changes/` e o
histórico em `changes/`. Use três dígitos e nunca mantenha duas Changes
concorrentes com o mesmo número.

## Programa atual

Nota: a [Change 072 — aviso do pedido de registro do software](072-aviso-pedido-registro-software/objective.md) tem implementação local validada; o CPD depende de candidato isolado e aprovação.

| Change | Nome canônico | Rota planejada | Fallback | Estado |
|---|---|---|---|---|
| 025 | `025-po-magico-governance-baseline` | `gpt-5.6-terra / medium` | `gpt-5.6-sol / medium` | publicada |
| 026 | `026-busca-publica-conteudo-revisado` | `gpt-5.6-terra / medium` | `gpt-5.6-sol / medium` | publicada |
| 027 | `027-registry-editorial-explicito` | `gpt-5.6-sol / medium` | `gpt-5.6-sol / high` | publicada |
| 028 | `028-manifesto-fontes-exercicios-ia` | `gpt-5.6-sol / high` | `gpt-5.6-sol / xhigh` | publicada |
| 029 | `029-atividade-individual-simuladores` | `gpt-5.6-sol / medium` | `gpt-5.6-sol / high` | publicada e validada |
| 030 | `030-auditoria-paridade-termo-quantum` | `gpt-5.6-sol / high` | `gpt-5.6-sol / xhigh` | planejada |
| 031 | `031-video-apresentacao-landing` | `gpt-5.6-terra / medium` | `gpt-5.6-sol / medium` | publicada e validada em produção |
| 032 | `032-po-magico-video-workflow-reference` | `gpt-5.6-terra / medium` | `gpt-5.6-sol / medium` | publicada e validada |
| 033 | `033-confiabilidade-desafio-do-dia` | `gpt-5.6-sol / high` | `gpt-5.6-terra / high` | publicada e validada em produção |
| 034 | `034-consistencia-avaliacoes-app` | `gpt-5.6-sol / xhigh` | `gpt-5.5 / xhigh` | publicada e validada em produção |
| 035 | `035-inventario-publico-migracao` | `gpt-5.6-sol / high` | `gpt-5.6-terra / high` | publicada e validada; privatização suspensa |
| 041 | `041-auditoria-integridade-pre-publicacao` | `gpt-5.6-sol / high` | `gpt-5.6-terra / high` | publicada e validada em produção |
| 042 | `042-analise-estatistica-integrada-uso` | `gpt-5.6-sol / high` | `gpt-5.6-terra / high` | consulta concluída; decisões de otimização pendentes |
| 043 | `043-dominio-canonico-termo-app-br` | `gpt-5.6-sol / high` | `gpt-5.6-terra / high` | publicada; validações Google e login ainda acompanhadas |
| 044 | `044-medicao-conversoes-e-funil` | `gpt-5.6-sol / high` | `gpt-5.6-terra / high` | publicada e validada; observação de 28 dias pendente |
| 045 | `045-otimizacao-google-ads-termo` | `gpt-5.6-terra / high` | `gpt-5.6-sol / high` | planejada; depende da T44 e de decisão de orçamento |
| 046 | `046-indexacao-seo-pos-dominio` | `gpt-5.6-sol / high` | `gpt-5.6-terra / high` | ajustes técnicos em CPD; Search Console do domínio canônico pendente |
| 047 | `047-otimizacao-landing-e-cta` | `gpt-5.6-terra / medium` | `gpt-5.6-sol / medium` | planejada; depende da T44 |
| 048 | `048-relatorio-agregado-avaliacoes` | `gpt-5.6-sol / high` | `gpt-5.6-terra / high` | opcional; consulta protegida |
| 049 | `049-recuperacao-configuracao-publica-auth` | `gpt-5.6-sol / high` | `gpt-5.6-terra / high` | publicada e validada em produção em 24/09/2026 |
| 050 | `050-contrato-unificado-adapter-termo` | `gpt-5.6-sol / high` | `gpt-5.6-terra / high` | publicada no commit `d001739` em 25/09/2026 |
| 051 | `051-ledger-projecoes-perfil-autoritativo` | `gpt-5.6-sol / xhigh` | `gpt-5.6-sol / high` | schema publicado e validado; runtime ativado pela T52; `db push` segue bloqueado pela divergência histórica de migrations |
| 052 | `052-modos-adaptativos-recompensas-pedagogicas` | `gpt-5.6-sol / high` | `gpt-5.6-sol / xhigh` | publicada por CPD em 25/09/2026; migração e banco validados; smoke autenticado tratado pela T55 |
| 053 | `053-ajuda-metodologica-explicabilidade` | `gpt-5.6-terra / medium` | `gpt-5.6-sol / medium` | publicada por CPD em 25/09/2026 |
| 054 | `054-avaliacao-academica-comunicacao-responsavel` | `gpt-5.6-sol / high` | `gpt-5.6-terra / high` | publicada e validada em produção em 25/09/2026; nenhum e-mail enviado |
| 055 | `055-reconciliacao-pos-publicacao-t50-t54` | `gpt-5.6-sol / high` | `gpt-5.6-sol / xhigh` | publicada e validada em produção em 25/09/2026 (`e10bb6c`) |
| 056 | `056-limpeza-oauth-legado-quantum` | `gpt-6.1-sol / high` | `gpt-6.1-sol / xhigh` | limpeza remota e login de produção validados; CPD documental 7bc7beb publicado READY em 03/10/2026; teste Preview real pendente por inexistência de ambiente |
| 057 | `057-compatibilidade-parametros-gemini` | `gpt-6.1-sol / high` | `gpt-6.1-sol / xhigh` | correção publicada e validada em produção em 07/10/2026 (`a202fee`); vínculo do aviso com TERMO não confirmado |

| 058 | `058-recuperacao-login-paineis-admin` | `gpt-6.1-sol / high` | `gpt-6.1-sol / xhigh` | publicada READY em 08/10/2026 (`e5dee16`); login Safari, audiência real e relatório validados; tabela de histórico ausente reconciliada |

| 059 | `059-relatorio-admin-pratico-atualizavel` | `gpt-6.1-sol / high` | `gpt-6.1-sol / xhigh` | publicada READY em 08/10/2026 (`1ff9365`); refresh autenticado validado; Pó Mágico v20261008.002 sincronizado |
| 060 | `060-aviso-legal-uma-vez-por-versao` | `gpt-6.1-sol / high` | `gpt-6.1-sol / xhigh` | publicada READY em 08/10/2026 (`f578359`); domínio canônico validado |
| 061 | `061-exportacao-pdf-exercicios-com-matematica` | `gpt-6.1-sol / high` | `gpt-6.1-sol / xhigh` | publicada READY em 09/10/2026 (`8d8f0ad`); PDF, domínio e matemática verificados |
| 062 | `062-privacidade-ga4-e-validacao-funil` | `gpt-6.1-sol / high` | `gpt-6.1-sol / xhigh` | publicada READY em 10/10/2026 (`f63a3e2`); ingestão GA4 e login real confirmados; `trk` em visualização de rota ainda pendente |
| 063 | `063-privacidade-navegacao-ga4` | `gpt-6.1-sol / high` | `gpt-6.1-sol / xhigh` | código publicado READY em 10/10/2026 (`1996ced`); domínio e configuração pública verificados; login real, GA4 pós-publicação e indexação GSC pendentes |
| 077 | `077-atividade-integrada-van-der-waals` | `gpt-6.2-sol / medium` | `gpt-6.2-sol / high` | atividade implementada e validada localmente; publicação e medição pós-publicação pendentes |

Os documentos datados em `changes/` constituem o histórico anterior e não são
renumerados. A busca pública já implementada localmente será reconciliada como
Change 026, sem duplicar sua implementação.
Antes da T077, a numeração foi conferida também no checkout canônico: há Changes
até 076, incluindo documentos locais ainda não incorporados à branch publicada.

## Roteamento de modelos

Cada Change deve declarar a rota planejada conforme o Pó Mágico e registrar a
rota real somente com evidência. Campos desconhecidos recebem `não exposto` ou
`não medido`; nunca devem ser inferidos.

As rotas acima são o ponto de partida e não comprovam execução. Escalonamentos
seguem falhas observáveis de validação. O ambiente consultado em 2026-09-11
expôs Luna, Terra e Sol; Astra não foi anunciado pelo host desta tarefa.

## Decisão sobre a visibilidade do repositório

Em 14/09/2026, após a auditoria T35, foi decidido manter `MSR-BR/termo`
público. O programa de privatização e as propostas T37–T40 foram suspensos e
não devem ser executados sem uma nova decisão humana explícita. Uma futura T36
poderá tratar somente da fronteira pública do Vercel e da proteção do índice
administrativo, sem alterar a visibilidade do GitHub. Essa proteção reduz a
exposição pelas URLs do produto, mas não torna confidenciais arquivos que
continuem rastreados no repositório público.

Use `_template/` para novas Changes.

A numeração salta de 035 para 041 porque a T36 permanece reservada ao hardening
independente do Vercel, enquanto T37–T40 continuam suspensas pela decisão
registrada na T35.
