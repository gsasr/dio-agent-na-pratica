# DIO Agent na Prática

> **Status:** Atividade certificada pela DIO em 07/12/2026. As quatro etapas, o relato e o bônus estão documentados. O comprovante específico de envio deste link não consta no registro do projeto.

Desafio de Projeto da [DIO](https://dio.me): configurar o [DIO Agent](https://github.com/digitalinnovationone/dio-agent) e usar suas skills para estudar, praticar e planejar a carreira.

## Evidências da prática

- [Configuração no VS Code e primeira interação](evidencias/01-configure.md).
- [Rubrica de avaliação](docs/avaliacao.md) e [validação reproduzível da correção de referência](docs/validacao-pratica.md).
- [Plano de estudos e avaliação do agente](evidencias/04-planejar.md).

## Ambiente e objetivos

| Parâmetro | Definição |
| --- | --- |
| Harness escolhido | Codex no VS Code |
| Formação | [Inteligência Artificial na Prática](https://www.dio.me/formacao-inteligencia-artificial-na-pratica) |
| Nível de programação | Intermediário |
| Disponibilidade | 5 horas semanais |
| Prazo proposto | 4 semanas (20 horas reservadas) |

Objetivo: compreender como instruções, contexto, modelo, ferramentas e skills trabalham juntos; avaliar a qualidade pedagógica e técnica das respostas e preservar a autonomia do estudante.

## Arquitetura

```mermaid
flowchart TD
    U[Estudante] --> H[Codex no VS Code]
    H --> M[Modelo de IA]
    A[AGENTS.md] --> H
    K[Persona e base de conhecimento] --> H
    A --> S[Procedimentos em SKILL.md]
    S --> H
    H --> T[Ferramentas autorizadas]
    M --> R[Orientação ou ação autorizada]
    R --> U
```

O harness fornece contexto e acesso a ferramentas. O AGENTS.md define a identidade e orienta a leitura dos procedimentos em skills/. Skills descrevem como agir; ferramentas executam operações autorizadas. O diagrama é conceitual: não comprova o acionamento nativo de skills nem chamadas específicas nesta sessão. O DIO Agent oficial permanece separado deste repositório de entrega.

## Como fazer

O [guia de execução](docs/execucao.md) reúne os quatro prompts obrigatórios, o bônus AI Builder, a coleta de evidências e a revisão final. A configuração original está no [repositório do DIO Agent](https://github.com/digitalinnovationone/dio-agent).

## Minha entrega

Conforme o enunciado da atividade, seção **O Que Entregar**, item de preenchimento do README, é permitida a descrição em texto do pedido e da resposta em vez dos prints. [Trecho da instrução](docs/requisitos-entrega.md).

Os resultados reais estão separados das propostas de referência.

### Configure

**Pergunta:** Oi! Quem é você e como pode me ajudar nos meus estudos na DIO?

**Critério:** identificar-se como DIO Agent e explicar seu papel como mentor de tecnologia, sem entregar respostas prontas. Conferir a pasta do agente, a revisão de origem e o modelo usado.

**Resultado real:** etapa concluída. O agente se identificou espontaneamente como DIO Agent, apresentou quatro formas de apoio e perguntou qual era o objetivo de estudo. Veja a [transcrição da interação](evidencias/01-configure.md). Revisão clonada: `5f5e11d95583d0eabcd883b214ef0e51bfb8889c`; modelo específico não informado. A identidade foi validada pelo comportamento observado, não por inspeção dos logs do harness.

### Estudar

**Tema:** diferença entre skill, prompt, modelo e harness, considerando nível intermediário.

**Síntese de referência:** o prompt descreve a intenção; a skill orienta o procedimento; o modelo interpreta o contexto; o harness fornece acesso autorizado a arquivos e ferramentas. Uma skill pode orientar perguntas de diagnóstico, exemplos e verificação de entendimento. Comportamento compatível com uma skill não prova que seu arquivo foi lido.

**Resultado real:** o agente explicou os cinco componentes por meio de um procedimento de contas a pagar, usando uma fatura fictícia de R$ 1.250 e um pedido de R$ 1.200. Abordou erros de seleção, validação determinística, dependência de integrações, duplicidade e atualização de regras. Encerrou com uma pergunta sobre como documentar e garantir uma tolerância de R$ 10. Veja a [transcrição e avaliação técnica](evidencias/02-estudar.md). A resposta é compatível com `explain-concept`; a leitura efetiva do arquivo não foi comprovada. A pergunta de compreensão foi respondida e recebeu uma devolutiva do DIO Agent. O agente validou a abordagem e refinou a solução: tolerância em configuração versionada, diferença absoluta em centavos e trilha de auditoria. A avaliação documenta o comportamento pedagógico do agente.

### Praticar

**Desafio:** somar os inteiros de 1 até N. O código inicial sobrescrevia a variável em vez de acumular.

**Dica real:** o agente explicou a causa, apresentou a evolução esperada para N = 3 (0 → 1 → 3 → 6), orientou casos de teste e mostrou como emular gets() e print() no Node.js, sem entregar a solução pronta. [Transcrição e avaliação](evidencias/03-praticar.md).

**Validação complementar:** diagnóstico original com 3 falhas em 4 casos; implementação corrigida de referência com 6/6 casos aprovados. [Comandos, resultados e limites](docs/validacao-pratica.md). Não houve submissão do código à DIO nem confirmação de execução no computador do estudante.

### Planejar

**Plano produzido pelo DIO Agent:** quatro semanas, cinco horas por semana, total de 20 horas: 8 h para a formação e margem, 10 h de prática empresarial e 2 h de avaliação. A prática evolui um protótipo local de triagem de faturas fictícias.

| Semana | Trilha / foco | Entregável complementar | Horas |
| --- | --- | --- | ---: |
| 1 | Entendendo a IA Que Você Já Usa | Fluxo e seis faturas fictícias | 5 |
| 2 | Prompt e Contexto: Pedindo Bem à IA | Prompts versionados e comparação de resultados | 5 |
| 3 | Seu Primeiro Assistente e o Próximo Passo | Skill, ferramenta simulada e testes | 5 |
| 4 | Consolidação e entrega do projeto oficial | Evidências, README e reprodução de três cenários | 5 |

Cada semana reserva 2 h de formação, 2 h 30 min de prática e 30 min de avaliação. A página oficial confirma três módulos com três atividades cada; a carga de 6 h foi citada pelo agente e corroborada no parecer de portfólio, que indicou o [catálogo oficial em inglês](https://www.dio.me/en/technologies/ia-generativa); o catálogo não pôde ser reaberto nesta revisão. A quarta semana não é um módulo oficial. O plano é uma proposta a executar, não comprovação de conclusão da formação ou do protótipo.

**Resultado real:** planejamento registrado. [Transcrição integral e avaliação](evidencias/04-planejar.md).

### Como foi para você

A experiência com o DIO Agent permitiu explorar, na prática, a configuração e utilização de agentes de inteligência artificial no VS Code com o Codex.

Ao longo do desafio, aprofundei os conceitos de skills, modelos, ferramentas e harnesses, explorei a abordagem de orientação pedagógica para resolução de problemas de programação e estruturei um plano de estudos direcionado à aplicação empresarial da inteligência artificial.

Como diferencial, ampliei o escopo do projeto com critérios de avaliação, testes reproduzíveis, documentação técnica e uma revisão crítica do próprio portfólio.

Um dos aspectos mais relevantes da experiência foi compreender a importância de combinar a capacidade interpretativa dos agentes com validações determinísticas, governança, rastreabilidade e supervisão humana.

Como próximo passo, pretendo aprofundar meus conhecimentos em orquestração de agentes de IA, buscando desenvolver soluções empresariais confiáveis e capazes de gerar valor mensurável.

## Bônus — Carreira AI Builder

**Recomendação do DIO Agent:** concluir a formação de base e seguir para a [Formação Avançada em Orquestração de Agentes de IA](https://www.dio.me/formacao-avancada-em-orquestracao-de-agentes-de-ia), após verificar a preparação em Python e APIs. Os três caminhos após a base são independentes.

```mermaid
flowchart TD
    A["Inteligência Artificial na Prática"] --> B["Revisar Python e APIs, se necessário"]
    B --> C["Orquestração de Agentes de IA"]
    C --> D["Piloto empresarial auditável"]
    D -.-> E["SaaS, opcional"]
```

| Versão proposta | Foco | Evidência futura |
| --- | --- | --- |
| 1 | Skill de triagem e validação determinística | Casos sintéticos e testes de fronteira |
| 2 | Agentes especializados, LangGraph, MCP e revisão humana | Retomada de fluxo, falhas e idempotência |
| 3 | Piloto auditável | Métricas de tempo, cobertura de exceções e governança |

O protótipo é uma proposta complementar, não parte obrigatória deste desafio nem um sistema já implementado. [Transcrição do bônus e avaliação](evidencias/05-ai-builder.md).

## Diferenciais de portfólio

- [Guia de execução no Codex](docs/execucao.md)
- [Rubrica de avaliação do agente](docs/avaliacao.md)
- [Reprodução dos dois testes e resultados](docs/validacao-pratica.md)
- [Parecer de portfólio e tratamento das recomendações](evidencias/06-revisao-portfolio.md)
- [Critérios de entrega e formato das evidências](docs/requisitos-entrega.md)
- [Registro de evidências e pendências](evidencias/registro.md)

## Referências

- [Template original do desafio](https://github.com/digitalinnovationone/dio-agent-na-pratica)
- [DIO Agent e documentação](https://github.com/digitalinnovationone/dio-agent)
- [AGENTS.md](https://github.com/digitalinnovationone/dio-agent/blob/main/AGENTS.md)
- [Skills oficiais](https://github.com/digitalinnovationone/dio-agent/tree/main/skills)
- [Documentação do Codex](https://developers.openai.com/codex)
- [Formação Inteligência Artificial na Prática](https://www.dio.me/formacao-inteligencia-artificial-na-pratica)

Projeto educacional independente, baseado no desafio público da DIO.
