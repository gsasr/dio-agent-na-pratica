# DIO Agent na Prática

> **Status:** configuração, estudo e prática registrados; planejamento e reflexão pendentes. Este projeto ainda não está pronto para submissão à DIO.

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

**Proposta de referência:** quatro semanas, com cinco horas disponíveis por semana (20 horas planejadas, não carga horária oficial).

| Semana | Módulo / foco | Horas | Marco verificável |
| --- | --- | ---: | --- |
| 1 | Entendendo a IA Que Você Já Usa | 5 | Distinguir chatbot, copiloto, agente e harness |
| 2 | Prompt e Contexto: Pedindo Bem à IA | 5 | Comparar prompts e documentar efeitos do contexto |
| 3 | Seu Primeiro Assistente e o Próximo Passo | 5 | Configurar o agente e registrar as interações |
| 4 | Consolidação e revisão (complemento) | 5 | Validar resultados, revisar evidências e finalizar README |

A semana 4 é uma proposta complementar, não um módulo oficial. A distribuição precisa ser reconciliada com a carga e progresso reais da matrícula. Se o agente não conseguir consultar a trilha, fornecer a lista diretamente.

**Plano real produzido pelo agente:** ainda não coletado.

### Como foi para você

Relato pessoal ainda não registrado. A reflexão será construída com base nas interações efetivas, nas dificuldades, nas adaptações do ambiente e no aprendizado do estudante, sem atribuir experiências não confirmadas.

## Bônus — Carreira AI Builder

Proposta de aplicação: desenvolver um assistente para analisar indicadores de negócio com dados sintéticos, regras verificáveis e aprovação humana para ações. Depois da formação de base, avaliar os caminhos independentes de IA aplicada a negócios, desenvolvimento de SaaS com IA e Claude Code e orquestração de agentes. Com programação intermediária, orquestração é uma hipótese de aprofundamento, condicionada à base de Python e ao objetivo confirmado na conversa com o agente.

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
