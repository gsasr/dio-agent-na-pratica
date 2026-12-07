# Validação complementar da prática

Ambiente isolado: Node.js v22.16.0. O parecer de portfólio também relata reprodução dos dois testes no Node.js v24.12.0 no commit 76423a2. Na revisão de 07/12/2026, foram executados o diagnóstico reforçado e uma reprodução equivalente do script de correção em Node.js v22.16.0. Nenhum desses testes comprova execução no computador do estudante ou aceitação pela DIO.

## Reproduzir

Na raiz do repositório, com Node.js instalado:

```sh
node docs/teste-original.mjs
node docs/teste-correcao.cjs
```

### Diagnóstico original

| N | Esperado | Obtido | Resultado |
| ---: | ---: | ---: | --- |
| 1 | 1 | 1 | Passa |
| 3 | 6 | 3 | Falha |
| 5 | 15 | 5 | Falha |
| 10 | 55 | 10 | Falha |

O primeiro script deve terminar sem erro de asserção: comprova os quatro valores produzidos pelo código defeituoso e o padrão de três falhas em quatro casos. Não é um teste de solução correta.

### Implementação de referência corrigida

| N | Esperado | Obtido | Resultado |
| ---: | ---: | ---: | --- |
| 1 | 1 | 1 | Passou |
| 2 | 3 | 3 | Passou |
| 3 | 6 | 6 | Passou |
| 5 | 15 | 15 | Passou |
| 0 | 0 | 0 | Passou (se permitido pelo enunciado) |
| 10 | 55 | 55 | Passou |

O segundo script deve informar 6/6 casos aprovados. Ele emula gets()/print(), usa stdin com CRLF e verifica saída e código de retorno em processos Node.js separados. A extensão .cjs garante CommonJS.

**Limites:** casos finitos, implementação de referência embutida, não avaliação do agente, não certificação da solução individual ou do avaliador da DIO. N=0 não estabelece que a plataforma aceite tal entrada.
