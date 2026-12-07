# DIO Agent na Prática

> **Status:** quatro etapas práticas e bônus AI Builder registrados; reflexão pessoal e revisão final pendentes. Este projeto ainda não está pronto para submissão à DIO.

Desafio de Projeto da [DIO](https://dio.me): configurar o [DIO Agent](https://github.com/digitalinnovationone/dio-agent) e usar suas skills para estudar, praticar e planejar a carreira.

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
    S[Skills e ferramentas] --> H
    M --> R[Orientação ou ação autorizada]
    R --> U
```

O harness fornece contexto e ferramentas ao modelo. O arquivo AGENTS.md define identidade, regras e seleção de skills; as skills orientam procedimentos específicos, sem garantir a correção de cada resposta. O DIO Agent oficial permanece separado deste repositório de entrega.

## Como fazer

O [guia de execução](docs/execucao.md) reúne os quatro prompts obrigatórios, o bônus AI Builder, a coleta de evidências e a revisão final. A configuração original está no [repositório do DIO Agent](https://github.com/digitalinnovationone/dio-agent).

## Minha entrega

Os resultados reais estão identificados separadamente das propostas de referência. A DIO aceita prints ou descrição textual fiel.

### Configure

**Pergunta:** Oi! Quem é você e como pode me ajudar nos meus estudos na DIO?

**Critério:** identificar-se como DIO Agent e explicar seu papel como mentor de tecnologia, sem entregar respostas prontas. Conferir a pasta do agente, a revisão de origem e o modelo usado.

**Resultado real:** etapa concluída. O agente se identificou espontaneamente como DIO Agent, apresentou quatro formas de apoio e perguntou qual era o objetivo de estudo. Veja a [transcrição da interação](evidencias/01-configure.md). Revisão clonada: `5f5e11d95583d0eabcd883b214ef0e51bfb8889c`; modelo específico não informado. A identidade foi validada pelo comportamento observado, não por inspeção dos logs do harness.

### Estudar

**Tema:** diferença entre skill, prompt, modelo e harness, considerando nível intermediário.

**Síntese de referência:** o prompt descreve a intenção; a skill orienta o procedimento; o modelo interpreta o contexto; o harness fornece acesso autorizado a arquivos e ferramentas. Uma skill pode orientar perguntas de diagnóstico, exemplos e verificação de entendimento. Comportamento compatível com uma skill não prova que seu arquivo foi lido.

**Resultado real:** o agente explicou os cinco componentes por meio de um procedimento de contas a pagar, usando uma fatura fictícia de R$ 1.250 e um pedido de R$ 1.200. Abordou erros de seleção, validação determinística, dependência de integrações, duplicidade e atualização de regras. Encerrou com uma pergunta sobre como documentar e garantir uma tolerância de R$ 10. Veja a [transcrição e avaliação técnica](evidencias/02-estudar.md). A resposta é compatível com `explain-concept`; a leitura efetiva do arquivo não foi comprovada. A pergunta de compreensão foi respondida e recebeu uma devolutiva do DIO Agent. O agente validou a abordagem e refinou a solução: tolerância em configuração versionada, diferença absoluta em centavos e trilha de auditoria. A avaliação documenta o comportamento pedagógico do agente.

### Praticar

**Desafio:** somar os inteiros de 1 até N. No exemplo oficial, a variável soma recebe i em cada iteração, perdendo o valor anterior.

**Dica de referência:** para N = 3, acompanhe a variável em cada passagem e compare com o total parcial esperado. Que informação precisa ser preservada? A solução corrigida deve ser construída pelo estudante.

| N | Esperado | Código original | Resultado |
| ---: | ---: | ---: | --- |
| 1 | 1 | 1 | Passa |
| 3 | 6 | 3 | Falha |
| 5 | 15 | 5 | Falha |
| 10 | 55 | 10 | Falha |

Teste diagnóstico reproduzível: `node docs/teste-original.mjs`. O código verifica a falha conhecida do exemplo, não a solução do estudante nem a execução do DIO Agent.

**Dica real do agente:** explicou a sobrescrita de `soma`, introduziu o conceito de acumulador, demonstrou a sequência esperada para N = 3 (0 → 1 → 3 → 6) e propôs testes para N = 1, 2, 5 e, se permitido, 0. Não entregou o código corrigido. Veja a [transcrição e avaliação](evidencias/03-praticar.md). Na interação seguinte, o agente confirmou o invariante e orientou a emulação de `gets()` e `print()` com Node.js. A validação complementar em ambiente isolado (Node.js v22.16.0) obteve 6/6 casos aprovados em uma implementação de referência corrigida, incluindo N = 0 (condicionado ao enunciado) e N = 10. [Resultados e reprodução](docs/validacao-pratica.md). Não houve submissão do código à plataforma DIO nem confirmação de execução no computador do estudante.

### Planejar

**Plano produzido pelo DIO Agent:** quatro semanas, cinco horas por semana, total de 20 horas: 8 h para a formação e margem, 10 h de prática empresarial e 2 h de avaliação. A prática evolui um protótipo local de triagem de faturas fictícias.

| Semana | Trilha / foco | Entregável complementar | Horas |
| --- | --- | --- | ---: |
| 1 | Entendendo a IA Que Você Já Usa | Fluxo e seis faturas fictícias | 5 |
| 2 | Prompt e Contexto: Pedindo Bem à IA | Prompts versionados e comparação de resultados | 5 |
| 3 | Seu Primeiro Assistente e o Próximo Passo | Skill, ferramenta simulada e testes | 5 |
| 4 | Consolidação e entrega do projeto oficial | Evidências, README e reprodução de três cenários | 5 |

Cada semana reserva 2 h de formação, 2 h 30 min de prática e 30 min de avaliação. A página oficial confirma três módulos com três atividades cada; a carga de 6 h foi citada pelo agente, mas não confirmada independentemente nesta revisão. A quarta semana não é um módulo oficial. O plano é uma proposta a executar, não comprovação de conclusão da formação ou do protótipo.

**Resultado real:** planejamento registrado. [Transcrição integral e avaliação](evidencias/04-planejar.md).

### Como foi para você

Relato pessoal ainda não registrado. A reflexão será construída com base nas interações efetivas, nas dificuldades, nas adaptações do ambiente e no aprendizado do estudante, sem atribuir experiências não confirmadas.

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
- [Teste de diagnóstico em JavaScript](docs/teste-original.mjs)
- [Validação complementar e resultados](docs/validacao-pratica.md)
- [Registro de evidências e pendências](evidencias/registro.md)

## Referências

- [Template original do desafio](https://github.com/digitalinnovationone/dio-agent-na-pratica)
- [DIO Agent e documentação](https://github.com/digitalinnovationone/dio-agent)
- [AGENTS.md](https://github.com/digitalinnovationone/dio-agent/blob/main/AGENTS.md)
- [Skills oficiais](https://github.com/digitalinnovationone/dio-agent/tree/main/skills)
- [Documentação do Codex](https://developers.openai.com/codex)
- [Formação Inteligência Artificial na Prática](https://www.dio.me/formacao-inteligencia-artificial-na-pratica)

Projeto educacional independente, baseado no desafio público da DIO.
