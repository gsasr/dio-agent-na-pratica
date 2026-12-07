# Validação complementar da prática

Data do registro: 07/12/2026. Ambiente isolado: Node.js v22.16.0. A validação não ocorreu no computador do estudante nem no avaliador da DIO.

Objetivo: verificar se a emulação de gets()/print() sugerida pelo agente funciona com uma implementação corrigida de referência. Entradas transmitidas via stdin com CRLF, saída comparada com o resultado esperado e código de saída verificado.

| N | Esperado | Obtido | Resultado |
| ---: | ---: | ---: | --- |
| 1 | 1 | 1 | Passou |
| 2 | 3 | 3 | Passou |
| 3 | 6 | 6 | Passou |
| 5 | 15 | 15 | Passou |
| 0 | 0 | 0 | Passou (se permitido pelo enunciado) |
| 10 | 55 | 55 | Passou |

Resultado: 6/6 testes aprovados. O caso 10 é complementar. O caso 0 não estabelece que a plataforma o aceita.

## Reproduzir

```sh
node docs/teste-correcao.cjs
```

O script reconstitui a entrada e a saída da DIO, usa um processo Node.js isolado por caso e verifica o código de saída e o valor obtido. A extensão .cjs garante CommonJS. Trata-se de uma referência de validação, não de uma solução entregue pelo DIO Agent nem de evidência de autoria ou execução individual.
