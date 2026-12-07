// Validação complementar: implementação de referência, não código fornecido pelo DIO Agent.
const { spawnSync } = require("node:child_process");
const assert = require("node:assert/strict");

const programa = String.raw`
const fs = require("node:fs");
const linhas = fs.readFileSync(0, "utf8").split(/\r?\n/);
let proximaLinha = 0;
function gets() { return linhas[proximaLinha++]; }
function print(valor) { console.log(valor); }
let n = parseInt(gets());
let soma = 0;
for (let i = 1; i <= n; i++) {
  soma += i;
}
print(soma);
`;

const casos = [[1,1],[2,3],[3,6],[5,15],[0,0],[10,55]];
for (const [n, esperado] of casos) {
  const resultado = spawnSync(process.execPath, ["-e", programa], {
    input: n + "\r\n", encoding: "utf8"
  });
  assert.equal(resultado.status, 0);
  assert.equal(resultado.stdout.trim(), String(esperado));
  console.log(n + " | " + esperado + " | " + resultado.stdout.trim() + " | PASS");
}
console.log("6/6 casos aprovados.");
