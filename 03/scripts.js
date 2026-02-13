let paises = [];

function LerPaises(){
    console.log(paises)
}

paises.push("Brasil", "Argentina", "Uruguai", "Paraguai", "Colômbia");

console.log(paises.length);

paises[1] = "Chile";

LerPaises()

paises.push("Peru");

paises.splice(2, 1);

LerPaises()