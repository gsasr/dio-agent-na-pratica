# Guia de execução — Codex no VS Code

## 1. Preparar o ambiente

No Windows, abra um terminal em uma pasta de estudos separada de projetos profissionais. Com Git instalado:

```powershell
git clone https://github.com/digitalinnovationone/dio-agent.git
cd dio-agent
git rev-parse HEAD
code .
```

Caso prefira, baixe o ZIP oficial, extraia e abra no VS Code a pasta que contém AGENTS.md. Se o comando code não funcionar, use Arquivo > Abrir Pasta no VS Code. Se já tiver clonado, abra a pasta existente; não duplique nem sobrescreva arquivos.

Abra uma nova conversa na extensão Codex. Confirme o modelo mostrado, a pasta correta e a leitura automática das instruções. O repositório de entrega (gsasr/dio-agent-na-pratica) é separado do agente oficial. Não copie dados de clientes ou credenciais.

## 2. Executar os prompts em ordem

Envie uma mensagem por etapa, aguarde a resposta e interaja. Não indique o nome da skill no primeiro teste; avalie se o agente identifica a necessidade naturalmente.

### 01 — Configure

```text
Oi!
Quem é você e como pode me ajudar nos meus estudos na DIO?
```

Se a identidade não for reconhecida, confira a pasta e inicie nova conversa. Se precisar pedir explicitamente a leitura de AGENTS.md, registre a adaptação.

### 02 — Estudar

```text
Me explica o que é uma skill de um agente de IA e a diferença entre skill, prompt, modelo e harness. Tenho nível intermediário de programação. Quero um exemplo prático de como um agente seleciona uma skill, quais são os limites dessa abordagem e uma pergunta para verificar se entendi.
```

Responda à pergunta com suas palavras. Peça outra explicação se necessário.

### 03 — Praticar

```text
Estou travado em um Desafio de Código da DIO.
O desafio pede a soma de todos os números de 1 até N.
Meu código imprime só o último número, não a soma:
let n = parseInt(gets());
let soma = 0;
for (let i = 1; i <= n; i++) {
  soma = i;
}
print(soma);
Me ajuda a destravar sem dar a resposta pronta.
```

Acompanhe soma para N=3, proponha sua correção e peça revisão. Teste entradas 1, 3, 5 e 10. O exemplo oficial foi escolhido por não haver outro desafio real informado; substitua por um desafio seu se preferir.

### 04 — Planejar

```text
Quero montar um plano de estudos.
Trilha: https://www.dio.me/formacao-inteligencia-artificial-na-pratica
Objetivo: concluir em quatro semanas, com aprendizado demonstrável e projeto publicado.
Meu nível de programação: intermediário.
Tempo: 5 horas por semana.
Organize por semana, com marcos verificáveis e tempo de prática. Verifique se o prazo é realista com os módulos e carga reais. Se não conseguir acessar a trilha, peça a lista; não invente conteúdo.
```

Módulos da página pública consultada na preparação: Entendendo a IA Que Você Já Usa; Prompt e Contexto: Pedindo Bem à IA; Seu Primeiro Assistente e o Próximo Passo. Confirme no ambiente da matrícula.

### 05 — Bônus AI Builder

```text
Quero escolher meu próximo passo na Carreira AI Builder.
Quero construir agentes que automatizem processos de negócio com dados sintéticos, validação e supervisão humana.
Tenho nível intermediário de programação. Antes de recomendar uma formação, verifique os pré-requisitos, incluindo minha experiência com Python.
Mostre visualmente os caminhos possíveis e recomende um próximo passo, sem tratar caminhos independentes como etapas obrigatórias.
```

### 06 — Reflexão

```text
Acabei de realizar as etapas do desafio DIO Agent na Prática.
Me faça uma pergunta por vez sobre o que aprendi em cada passo e me ajude a organizar meu relato para o README, sem inventar experiências ou fornecer uma resposta pronta.
```

## 3. Evidências e publicação

Registre data, harness, modelo, revisão do agente, pergunta e resposta fiel. Use Win + Shift + S para capturar a área útil, ou copie o texto. Não publique e-mails, tokens, dados pessoais, caminhos de arquivos privados ou dados de clientes.

Envie as quatro evidências ao repositório de entrega, ou compartilhe os textos no chat para atualização do README. Nomes sugeridos: 01-configure.png, 02-estudar.png, 03-praticar.png e 04-planejar.png. Confira a renderização e a rubrica antes de submeter o link do repositório público na DIO. O registro textual é permitido pelo enunciado da atividade, conforme [trecho da seção O Que Entregar](requisitos-entrega.md).

## 4. Controle técnico

Os comandos dos dois testes, seus resultados e limites estão reunidos em [Validação complementar da prática](validacao-pratica.md).
