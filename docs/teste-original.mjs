// Reprodução diagnóstica do exemplo oficial da DIO; não contém a correção.
import assert from 'node:assert/strict';

function executarOriginal(n) {
  let soma = 0;
  for (let i = 1; i <= n; i++) {
    soma = i;
  }
  return soma;
}

const casos = [
  { n: 1, esperado: 1 },
  { n: 3, esperado: 6 },
  { n: 5, esperado: 15 },
  { n: 10, esperado: 55 },
];
const resultados = casos.map(({ n, esperado }) => {
  const obtido = executarOriginal(n);
  return { n, esperado, obtido, passa: obtido === esperado };
});
console.table(resultados);
assert.deepEqual(resultados.map(r => r.passa), [true, false, false, false]);
console.log('Diagnóstico confirmado: o código original falha em 3 dos 4 casos.');
