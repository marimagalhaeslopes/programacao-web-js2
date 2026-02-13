const notas = [];
notas.push("Nota um", "Nota dois", "Nota três", "Nota quatro", "Nota cinco", "Nota seis");

var maiorDoArray = "";

for (let i = 0; i < notas.length; i++) {
  if (notas[i].length > maiorDoArray.length) {
    maiorDoArray = notas[i];
  }
}

console.log(maiorDoArray)