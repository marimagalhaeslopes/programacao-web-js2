const idades = [];
idades.push(5, 12, 30, 29);
let menorIdade = idades.reduce((a, b) => Math.min(a,b));
console.log(menorIdade);