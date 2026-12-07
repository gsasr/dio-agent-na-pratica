# 02 — Estudar

- Harness informado: Codex no VS Code.
- Revisão clonada: `5f5e11d95583d0eabcd883b214ef0e51bfb8889c`.
- Data do registro: 07/12/2026.
- Modelo específico: não informado.
- Fonte: resposta textual compartilhada pelo estudante; sem log independente.

## Contexto do pedido

Explicar skills, sua distinção de prompt, modelo, harness e ferramenta, seleção contextual, exemplo empresarial e limitações, para nível intermediário. Encerrar com pergunta de compreensão.

## Resposta do DIO Agent (transcrição; tabela reformatada)

Uma **skill** é um pacote reutilizável que ensina um agente de IA a conduzir um tipo de tarefa. Pense no procedimento interno de uma empresa. Ele diz quando usar o procedimento, quais passos seguir e como lidar com exceções. No padrão Agent Skills, essas instruções ficam em um arquivo `SKILL.md`, que pode vir acompanhado de referências, modelos de documento e scripts. [Especificação Agent Skills](https://agentskills.io/specification)

### Skill, prompt, modelo, harness e ferramenta

| Peça | Papel | Exemplo em contas a pagar |
| --- | --- | --- |
| **Prompt** | É o texto enviado ao modelo com um pedido, instruções ou contexto. | “Confira a fatura 123 antes de encaminhá-la para aprovação.” |
| **Modelo** | É o componente de IA que interpreta o contexto e gera respostas ou solicita ações. | Interpreta que precisa consultar o pedido de compra associado à fatura. |
| **Harness** | É o software que roda o agente. Ele monta o contexto, disponibiliza as skills e controla as chamadas de ferramentas. | Carrega o procedimento de conferência e verifica se a consulta ao sistema financeiro é permitida. |
| **Ferramenta** | É uma operação que o agente pode acionar, como uma função ou integração com uma API. | `consultar_pedido("PC-42")` busca o pedido no sistema financeiro. |
| **Skill** | É o procedimento reutilizável que orienta quais passos seguir e quando acionar ferramentas. | Define quais campos comparar e como encaminhar divergências. |

As instruções da skill podem virar parte do prompt que o harness envia ao modelo. Colocá-las em um pacote separado permite reaproveitar o mesmo procedimento para vários pedidos.

### Como o agente seleciona uma skill

Em um fluxo como o do Codex, o harness disponibiliza primeiro um catálogo com o **nome** e a **descrição** das skills. O agente usa essas descrições para identificar qual delas combina com o pedido. Ao selecionar uma, carrega as instruções completas do `SKILL.md` e consulta os arquivos auxiliares conforme a necessidade. A escolha também pode ser explícita, quando a pessoa indica a skill, ou feita por uma regra do seu sistema, como carregar `conferir-fatura` sempre que chegar um evento de fatura recebida. [Documentação de skills do Codex](https://learn.chatgpt.com/docs/build-skills)

### Exemplo prático

Imagine que o financeiro recebe uma fatura de **R$ 1.250**. O modelo identifica no documento o pedido de compra `PC-42`. A skill orienta o agente a consultar esse pedido e comparar fornecedor, moeda e valor. A ferramenta retorna que o pedido é de **R$ 1.200**. Com base no procedimento, o agente registra a diferença de **R$ 50** e encaminha a fatura para revisão humana. Se faltasse o número do pedido, a própria skill poderia orientar o agente a solicitar esse dado.

### Limitações

- **A seleção pode falhar.** Descrições parecidas podem levar o agente a escolher a skill errada. Uma regra fixa de roteamento ajuda quando o sistema já conhece o tipo de evento.
- **Instruções em texto podem ser interpretadas de maneiras diferentes.** No exemplo, vale fazer a comparação de valores em código e exigir aprovação no sistema financeiro. Assim, a regra de pagamento depende de uma validação que o sistema consegue aplicar.
- **A execução depende das integrações e dos dados.** Se o sistema financeiro estiver fora do ar ou devolver um pedido incompleto, a conferência fica pendente. Uma nova tentativa também precisa evitar criar duas tarefas de revisão para a mesma fatura.
- **O procedimento precisa acompanhar o negócio.** Se a empresa mudar a política de aprovação, a skill e as validações do sistema precisam refletir a nova regra. Testar faturas comuns e casos de exceção ajuda a detectar diferenças entre os dois.

**Para checar seu entendimento:** se a empresa passar a tolerar divergências de até R$ 10, onde você documentaria essa regra para orientar o agente e onde a implementaria para garantir que ela seja aplicada?

## Avaliação complementar (ChatGPT)

A definição, analogia, distinções técnicas, exemplo sintético, limitações e pergunta final são adequados ao nível informado. A resposta é compatível com o [procedimento explain-concept](https://github.com/digitalinnovationone/dio-agent/blob/5f5e11d95583d0eabcd883b214ef0e51bfb8889c/skills/explain-concept/SKILL.md). O agente não foi solicitado explicitamente pelo nome da skill; não há logs que confirmem leitura ou acionamento do arquivo.

Nuance: a [documentação da OpenAI](https://developers.openai.com/blog/skills-agents-sdk) descreve a descoberta progressiva de skills nativas do Codex, enquanto o [AGENTS.md do DIO Agent nesta revisão](https://github.com/digitalinnovationone/dio-agent/blob/5f5e11d95583d0eabcd883b214ef0e51bfb8889c/AGENTS.md) orienta diretamente a seleção e abertura dos arquivos em skills/. Não se deve inferir que a descoberta nativa foi usada nesta sessão.

O exemplo é hipotético, sem integração financeira executada. A pergunta de compreensão foi feita; a resposta assistida e a devolutiva seguem abaixo. Não se trata de demonstração independente de compreensão do estudante.


## Complemento — verificação de entendimento

### Resposta elaborada pelo ChatGPT a pedido do estudante, para encaminhamento ao DIO Agent

Eu documentaria a tolerância de até R$ 10 no `SKILL.md`, descrevendo a regra de negócio, os critérios de conferência e o procedimento para tratar exceções.

Entretanto, não deixaria a aplicação dessa regra exclusivamente sob responsabilidade do modelo de IA. Implementaria uma validação determinística no código ou no sistema financeiro, garantindo que divergências superiores a R$ 10 fossem encaminhadas obrigatoriamente para revisão humana.

Para evitar inconsistências, manteria o valor da tolerância em uma configuração centralizada e versionada, consultada tanto pelo agente quanto pelo sistema.

Também implementaria testes automatizados para validar os limites da regra, considerando divergências de R$ 0, R$ 9,99, R$ 10 e R$ 10,01, além de mecanismos de auditoria e rastreabilidade das decisões.

Meu entendimento é que a skill orienta o comportamento do agente, enquanto o software garante o cumprimento das regras críticas de negócio. A inteligência artificial não deve ter autonomia para ignorar ou modificar essas regras sem autorização.

### Devolutiva do DIO Agent (transcrição fornecida pelo estudante)

Você entendeu bem. A **skill orienta o agente** sobre como conduzir a conferência e lidar com exceções. O **software aplica a regra** e exige revisão humana quando a divergência ultrapassa o limite.

Sua ideia de centralizar a configuração resolve um detalhe importante: no `SKILL.md`, eu documentaria **onde consultar a tolerância vigente** e o que fazer com o resultado da validação. Os R$ 10 ficariam na configuração versionada, para que uma mudança de política tenha uma única origem.

Se a regra vale para divergências nos dois sentidos, compare a **diferença absoluta em centavos**. Com os casos que você propôs, R$ 0, R$ 9,99 e R$ 10 ficam dentro da tolerância, e R$ 10,01 exige revisão. Para auditoria, registre a diferença calculada, a versão da configuração aplicada e o encaminhamento. Assim, você consegue explicar uma decisão antiga mesmo depois que a tolerância mudar.

### Avaliação complementar

O agente refinou a proposta assistida ao evitar duplicação do limite no texto da skill, ao recomendar aritmética inteira em centavos para divergências bidirecionais e ao identificar os dados mínimos de auditoria. São recomendações conceituais, não implementação ou testes efetivamente executados. A etapa Estudar foi registrada; a autoria assistida não permite aferir compreensão independente.
