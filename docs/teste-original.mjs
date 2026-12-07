import assert from 'node:assert/strict';
function executarOriginal(n) {
  let soma = 0;
  for (let i = 1; i <= n; i++) soma = i;
  return soma;
}
const casos = [[1,1,1],[3,6,3],[5,15,5],[10,55,10]];
const resultados = casos.map(([n,esperado,original]) => ({n,esperado,original,obtido:executarOriginal(n)}));
assert.deepEqual(resultados.map(r=>r.obtido),casos.map(c=>c[2]));
assert.deepEqual(resultados.map(r=>r.obtido===r.esperado),[true,false,false,false]);
console.table(resultados); console.log('Diagnostico: 3 falhas em 4 casos; valores originais confirmados.');
