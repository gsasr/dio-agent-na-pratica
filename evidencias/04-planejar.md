# 04 — Planejar

- Harness informado: Codex no VS Code.
- Revisão clonada: `5f5e11d95583d0eabcd883b214ef0e51bfb8889c`.
- Data do registro: 07/12/2026.
- Modelo específico: não informado.
- Fonte: resposta textual compartilhada; sem log independente.

## Pedido

Plano de quatro semanas para a formação Inteligência Artificial na Prática, nível intermediário, 5 h/semana, aplicação empresarial, objetivos mensuráveis, exercícios, entregáveis e avaliação de viabilidade.

## Resposta do DIO Agent (transcrição; tabela reformatada)

**Sim, 20 horas são suficientes para a formação e um protótipo local de portfólio.** O catálogo da DIO informa **6 horas de carga oficial**, e a página da formação lista **3 módulos com 3 atividades cada** e apresenta o projeto final com o DIO Agent. Das suas 20 horas, eu reservaria **8 h para a trilha oficial**, incluindo 2 h de margem para revisão e entrega, **10 h para prática empresarial** e **2 h para avaliar o aprendizado**. [Catálogo de IA Generativa da DIO](https://www.dio.me/es/technologies/ia-generativa) · [Página da formação](https://www.dio.me/formacao-inteligencia-artificial-na-pratica)

## Plano de quatro semanas

Para aproveitar seu nível intermediário e o que você já usa no VS Code, sugiro evoluir um único projeto complementar: **um assistente de triagem de faturas fictícias**. Ele interpreta os dados da fatura, consulta um pedido de compra simulado e encaminha exceções para revisão. Você pode reaproveitar a regra de tolerância que já discutimos para praticar a integração entre uma skill e uma validação em código.

| Semana | Trilha oficial — 2 h | Prática empresarial — 2 h 30 min | Entregável de portfólio | Checagem — 30 min |
| --- | --- | --- | --- | --- |
| **1** | **Entendendo a IA Que Você Já Usa.** Estude IA generativa, modelos de linguagem e as diferenças entre chatbot, copiloto e agente. | Mapeie a triagem de faturas. Identifique entradas, decisões e exceções. Separe a interpretação de texto das regras que o código consegue aplicar. | README com o fluxo do processo e **6 faturas fictícias** com resultados esperados. | Explique a diferença entre chatbot, copiloto e agente usando o processo como exemplo. Justifique **duas decisões** que devem ficar no código ou com uma pessoa. |
| **2** | **Prompt e Contexto: Pedindo Bem à IA.** Pratique formular objetivos claros e fornecer o contexto necessário para a tarefa. | Crie dois prompts para extrair número do pedido e valor. Rode ambos com as mesmas 6 faturas e compare os resultados com o esperado. | Prompts versionados e tabela com acertos, erros e campos ausentes. | Confirme que o formato de saída funciona nos **6 casos** e que uma fatura sem número do pedido gera uma indicação de dado ausente. Explique uma mudança que melhorou o prompt. |
| **3** | **Seu Primeiro Assistente e o Próximo Passo.** Configure o DIO Agent e comece a registrar as evidências para o projeto oficial. | Escreva o `SKILL.md` de triagem, disponibilize uma ferramenta simulada de consulta de pedidos e implemente a tolerância em uma configuração lida pelo código. | Skill, ferramenta simulada e testes automatizados no repositório. | Valide os quatro limites **R$ 0, R$ 9,99, R$ 10 e R$ 10,01**. Confirme que apenas o último exige revisão por divergência e teste também um pedido ausente. |
| **4** | **Projeto oficial DIO Agent na Prática.** Finalize as evidências de uso das skills para estudar, praticar e planejar a carreira. Revise as pendências e conclua a entrega na plataforma. | Rode o protótipo de ponta a ponta com uma fatura normal, uma com dados incompletos e uma acima da tolerância. Registre o resultado e a versão da regra aplicada. | Entrega oficial na DIO e README do protótipo com instruções de execução, exemplos e resultados dos testes. | Confirme a conclusão na plataforma e tente reproduzir os **três cenários** seguindo apenas o README. |

Os blocos de 2 h são uma distribuição do seu tempo, pois a DIO publica a carga total, mas a página pública consultada não detalha a duração por módulo. Se uma atividade oficial levar mais tempo, use primeiro a margem da quarta semana. Você pode registrar os blocos na **Meta de Estudo** da DIO para acompanhar o ritmo.

## Depois da formação

1. **Avance para Inteligência Artificial Aplicada a Negócios.** Use o protótipo para medir onde a automação ajuda. Comece pelo tempo de triagem e pela proporção de casos encaminhados para revisão. [Carreira AI Builder na DIO](https://www.dio.me/#careers)
2. **Aprofunde-se em Orquestração de Agentes de IA.** Evolua a consulta simulada para uma API em ambiente de teste e trabalhe três situações concretas: indisponibilidade da ferramenta, reprocessamento de uma fatura e aprovação humana registrada. [Carreira AI Builder na DIO](https://www.dio.me/#careers)

## Avaliação complementar

A [página oficial](https://www.dio.me/formacao-inteligencia-artificial-na-pratica) confirma os três módulos, três atividades por módulo e o projeto final. A carga de 6 h é informada na resposta, mas o catálogo citado não pôde ser consultado independentemente nesta revisão. O parecer posterior de portfólio relatou confirmação das 6 h no [catálogo oficial em inglês](https://www.dio.me/en/technologies/ia-generativa). Não foi possível reabrir esse catálogo durante a revisão final; a confirmação é atribuída ao parecer. Conferir na matrícula em caso de divergência. O plano reserva 20 h, com 8 h para a trilha e margem, 10 h de prática e 2 h de avaliação. A viabilidade depende da disponibilidade e do escopo real; o protótipo é uma proposta, não uma implementação concluída.

A resposta é coerente com [study-plan na revisão clonada](https://github.com/digitalinnovationone/dio-agent/blob/5f5e11d95583d0eabcd883b214ef0e51bfb8889c/skills/study-plan/SKILL.md): perfil, módulos, marcos, ritmo e Meta de Estudo. Não há confirmação da leitura do arquivo por logs. A semana 4 não constitui um quarto módulo oficial. As recomendações de carreira são preliminares; os caminhos não são pré-requisitos obrigatórios entre si.
