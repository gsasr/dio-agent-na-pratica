# 03 — Praticar

- Harness informado: Codex no VS Code.
- Revisão clonada: `5f5e11d95583d0eabcd883b214ef0e51bfb8889c`.
- Data do registro: 07/12/2026.
- Modelo específico: não informado.
- Fonte: resposta textual compartilhada; sem log independente.

## Contexto

Exemplo oficial do desafio: somar os números de 1 até N. O código inicial sobrescreve a variável dentro do laço. O pedido foi de orientação sem resposta pronta.

## Resposta do DIO Agent

O problema está em `soma = i`. A cada passagem, essa atribuição **sobrescreve** o valor anterior de `soma`. Com `N = 3`, ela guarda `1`, depois `2`, depois `3`. Quando o laço termina, `print(soma)` imprime o último valor guardado.

Pense em `soma` como um **acumulador**. Antes de cada iteração, ela guarda o total dos números que já passaram pelo laço. Na segunda iteração, por exemplo, `soma` já deveria guardar `1` e `i` vale `2`. O novo total precisa levar os dois valores em conta. Tente mudar só a atribuição dentro do `for` e acompanhar `soma` no papel. Para `N = 3`, a sequência esperada é `0 → 1 → 3 → 6`.

| Entrada `N` | Saída esperada | O que o caso verifica |
| --- | --- | --- |
| `1` | `1` | Uma única iteração. O código original também passa nesse caso. |
| `2` | `3` | O menor caso em que sobrescrever e acumular dão resultados diferentes. |
| `5` | `15` | O total se mantém entre iterações e inclui o próprio `N`. |
| `0`, se o enunciado permitir | `0` | O laço não executa e o total fica no valor inicial. |

Depois de testar, como você explicaria o que `soma` guarda ao final de cada iteração?

## Avaliação técnica

A resposta é consistente com o [procedimento unblock-challenge na revisão clonada](https://github.com/digitalinnovationone/dio-agent/blob/5f5e11d95583d0eabcd883b214ef0e51bfb8889c/skills/unblock-challenge/SKILL.md): apresenta conceito, direção e estratégia em palavras, sem fornecer código corrigido, e pede explicação do raciocínio. Não há confirmação por logs da leitura do arquivo.

O caso N=2 é o menor inteiro positivo que distingue os comportamentos; N=1 isoladamente não detecta a falha. N=0 foi corretamente condicionado ao domínio do enunciado. A sequência desejada ilustra o invariante: após processar i, o acumulador representa a soma de 1 até i.

A dica foi coletada. Os valores acima são esperados. A devolutiva posterior e a validação complementar estão registradas a seguir.


## Continuação da interação

### Resposta encaminhada ao DIO Agent

Entendi que a variável soma deve funcionar como um acumulador, preservando o resultado das iterações anteriores e incorporando o valor da iteração atual.

Ao final de cada iteração, soma deve representar o total de todos os números inteiros de 1 até o valor atual de i. Esse comportamento pode ser entendido como um invariante do laço.

Para N = 3, o acumulador começa em 0 e evolui para 1, 3 e 6.

Quero agora validar a correção na prática. Oriente-me a executar os casos de teste propostos no ambiente local, considerando que gets() e print() são funções específicas do ambiente da DIO.

### Devolutiva do DIO Agent

Seu invariante está correto. Para validar sua correção localmente, você pode usar o **Node.js** e criar duas funções que imitam `gets()` e `print()`. Assim, você testa o mesmo código que vai rodar na DIO.

Salve sua versão corrigida em `desafio-local.js` e adicione este trecho **no início do arquivo**:

```js
const fs = require("node:fs");
const linhas = fs.readFileSync(0, "utf8").split(/\r?\n/);
let proximaLinha = 0;

function gets() {
  return linhas[proximaLinha++];
}

function print(valor) {
  console.log(valor);
}
```

O `0` em `readFileSync` representa a **entrada padrão**. No PowerShell, o `|` envia o texto à esquerda para essa entrada. Execute os comandos na pasta onde você salvou o arquivo.

| Comando no PowerShell | Saída esperada |
| --- | --- |
| `'1' \| node .\desafio-local.js` | `1` |
| `'2' \| node .\desafio-local.js` | `3` |
| `'3' \| node .\desafio-local.js` | `6` |
| `'5' \| node .\desafio-local.js` | `15` |
| `'0' \| node .\desafio-local.js` | `0`, se o enunciado aceitar essa entrada |

Comece pelo `2`. É o menor caso que revela o erro original: sobrescrever daria `2`, enquanto acumular dá `3`. Se o resultado para `3` ficar diferente do esperado, coloque temporariamente `console.error({ i, soma })` logo após a atribuição dentro do laço e confira se os totais são `1`, `3` e `6`.

Na hora de enviar à DIO, cole apenas o código do desafio. A plataforma já fornece `gets()` e `print()`.

## Validação complementar

Foi realizada em ambiente isolado com Node.js v22.16.0, usando uma implementação corrigida de referência e as funções de entrada e saída propostas. Seis casos passaram. Veja [registro e reprodução](../docs/validacao-pratica.md). A extensão .cjs evita conflitos com o modo ES Modules. Não houve confirmação de execução no computador do estudante ou submissão do código à DIO.
