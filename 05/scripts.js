let paises = [];

paises.push("Brasil", "Argentina", "Uruguai", "Paraguai", "Colômbia");

console.log(paises.length);

paises[1] = "Chile";

console.log(paises);

paises.push("Peru");

paises.splice(2, 1);

console.log(paises);

paises.pop();

console.log(paises);

paises.push("Venezuela", "Equador");

console.log(paises);