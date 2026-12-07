# 05 — Bônus: Carreira AI Builder

- Harness informado: Codex no VS Code.
- Revisão clonada: `5f5e11d95583d0eabcd883b214ef0e51bfb8889c`.
- Data do registro: 07/12/2026.
- Modelo específico: não informado.
- Fonte: resposta textual compartilhada; sem log independente.

## Contexto do pedido

Identificar as formações oficiais da Carreira AI Builder, comparar objetivos e preparação, recomendar uma sequência coerente com programação intermediária e interesse em agentes empresariais, orquestração, governança, integração e supervisão humana.

## Resposta do DIO Agent (transcrição, com tabelas e bloco Mermaid reformatados)

**Seu próximo passo é a Formação Avançada em Orquestração de Agentes de IA**, assim que concluir **Inteligência Artificial na Prática**, caso ainda esteja cursando a base. É o caminho mais direto para o que você quer construir: agentes com papéis definidos, conectados a sistemas empresariais e com supervisão humana. Como você já programa e usa agentes no VS Code, eu checaria principalmente sua fluência em Python antes de começar. [Formação Avançada em Orquestração de Agentes de IA](https://www.dio.me/formacao-avancada-em-orquestracao-de-agentes-de-ia)

### Formações oficiais da Carreira AI Builder

A DIO apresenta **uma formação de base e três caminhos** para escolher conforme o objetivo. Na tabela, a preparação sugerida indica o que ajuda a acompanhar cada formação. As páginas públicas de SaaS e Orquestração consultadas não informam pré-requisitos formais. [Guia da Carreira AI Builder](https://www.dio.me/careers/ai-builder) · [Visão geral das quatro formações](https://pages.dio.me/lp-black-friday-2026-live-on)

| Formação oficial | Conteúdo e objetivo confirmados | Pré-requisitos e preparação |
| --- | --- | --- |
| **Inteligência Artificial na Prática** | Fundamentos de modelos de linguagem, engenharia de prompt e de contexto e criação de um assistente pessoal. O projeto final usa o DIO Agent para estudar, praticar e planejar a carreira. | A DIO apresenta a base como acessível sem pré-requisitos. [Página da formação](https://www.dio.me/formacao-inteligencia-artificial-na-pratica) |
| **Inteligência Artificial Aplicada a Negócios** | Validação de uma ideia, criação de um produto digital no Lovable e automação com n8n. É a opção para testar uma solução com usuários e colocar um fluxo em operação rapidamente. | A DIO apresenta o caminho como possível sem programar. A página pública mistura descrições de outra formação, então usei a apresentação oficial da carreira para confirmar o escopo. [Visão geral da DIO](https://pages.dio.me/lp-black-friday-2026-live-on) · [Página da formação](https://www.dio.me/formacao-inteligencia-artificial-aplicada-negocios) |
| **Desenvolvimento de SaaS com IA e Claude Code** | Desenvolvimento guiado por especificação, com agentes de código apoiando back-end, front-end, testes e deploy. A entrega é um MVP publicado com TypeScript, Next.js e Supabase. | Lógica de programação, Git e fundamentos de desenvolvimento web ajudam a acompanhar. [Página da formação](https://www.dio.me/formacao-desenvolvimento-de-saas-com-ia-e-claude-code) |
| **Formação Avançada em Orquestração de Agentes de IA** | Agentes e delegação com Claude Code, LangChain e LangGraph, integração com ferramentas e sistemas via MCP e supervisão humana. A entrega oficial é um time de agentes aplicado a um processo de negócio. | Python básico é a preparação recomendada. Um bom teste é conseguir chamar uma API, tratar erros e escrever um teste para a resposta. [Página da formação](https://www.dio.me/formacao-avancada-em-orquestracao-de-agentes-de-ia) |

SaaS ganha relevância quando você quiser empacotar a automação em um produto com interface e deploy. IA Aplicada a Negócios faz sentido quando o objetivo for validar uma ideia rapidamente com Lovable e n8n. Para o seu próximo passo, a prioridade é aprender a controlar **como o processo é executado**, incluindo o uso de ferramentas e os pontos em que uma pessoa precisa decidir.

### Sequência recomendada para você

```mermaid
flowchart TD
    A["Inteligência Artificial na Prática — base oficial"]
    B["Revisar Python e consumo de APIs, se necessário — prática complementar"]
    C["Formação Avançada em Orquestração — próximo passo oficial"]
    D["Piloto de triagem com auditoria e métricas — projeto complementar"]
    E["Desenvolvimento de SaaS — formação opcional para transformar o fluxo em produto"]
    A --> B --> C --> D
    D -.-> E
```

### Portfólio progressivo e competências a desenvolver

Aproveite o **protótipo de triagem de faturas** do seu plano anterior como um único projeto que evolui em três versões. As entregas e os controles abaixo são sugestões complementares.

| Projeto | O que construir | Competências e evidência |
| --- | --- | --- |
| **1. Triagem com uma skill reutilizável** | Um agente extrai dados de faturas fictícias e consulta pedidos por uma ferramenta simulada. O código aplica a tolerância em centavos, a partir de uma configuração versionada. | **Design de skills, saídas estruturadas e validação determinística.** Demonstre os quatro limites que você já propôs — R$ 0, R$ 9,99, R$ 10 e R$ 10,01 — mais casos com dados ausentes. |
| **2. Fluxo supervisionado com agentes especializados** | Separe extração e investigação de divergências. Use LangGraph para controlar o estado e pausar exceções para revisão. Conecte uma ferramenta de consulta via MCP a uma API de teste. | **Orquestração, integração e recuperação de falhas.** Demonstre que o fluxo retoma após a decisão humana e que reprocessar a mesma fatura gera uma única solicitação de revisão. |
| **3. Piloto auditável com métricas** | Adicione acesso por papel, permissões mínimas nas ferramentas e um histórico que registre a versão da regra, o encaminhamento e quem decidiu. Rode a triagem em modo de simulação sobre um lote fixo de casos. | **Governança, segurança, auditoria e avaliação.** Compare o fluxo com uma triagem manual usando os mesmos casos. Meça tempo por fatura, proporção de casos enviados para revisão e exceções que deveriam ter sido encaminhadas. |

O melhor resultado para mostrar no portfólio é **quanto trabalho manual o fluxo economizou sem deixar passar exceções críticas**. Essa comparação demonstra valor empresarial e mostra onde a supervisão humana continua sendo necessária.

## Avaliação complementar

A recomendação é coerente com a [skill ai-builder-path na revisão clonada](https://github.com/digitalinnovationone/dio-agent/blob/5f5e11d95583d0eabcd883b214ef0e51bfb8889c/skills/ai-builder-path/SKILL.md), que apresenta uma base e três caminhos independentes. O conteúdo de Orquestração e SaaS foi corroborado nas respectivas páginas oficiais; a descrição de IA Aplicada a Negócios também consta na skill. Não foi realizada uma verificação independente de todas as páginas citadas pelo agente. Python básico é preparação recomendada pela skill, e não foi confirmado como pré-requisito formal da matrícula.

A resposta diferencia cursos oficiais de projetos complementares e oferece uma sequência visual. A formação avançada foi recomendada, não iniciada ou concluída; as três versões do protótipo são propostas, sem resultados de negócio medidos. O uso específico da skill não foi confirmado por logs.

### Complemento de avaliação do piloto futuro

Para avaliar impacto, compare um lote fixo de casos sintéticos com uma referência manual e registre tempo mediano por caso, cobertura de exceções críticas (exceções corretamente encaminhadas / exceções críticas presentes), encaminhamentos indevidos e duplicidades. Inclua falhas de ferramentas, campos ausentes e limites bidirecionais da tolerância. Não trate bons resultados em uma amostra pequena como garantia de segurança em produção.
