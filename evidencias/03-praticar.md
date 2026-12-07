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

A dica foi coletada. Os resultados da execução da correção e a devolutiva posterior ainda não foram registrados. Os valores acima são esperados, não resultados de testes da versão corrigida.
