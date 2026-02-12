let numeroUser = prompt("Digite um número");

let valores = [];

while(numeroUser < 30){
    valores.push(numeroUser);
    numeroUser = prompt("Digite um número");
}

console.log(valores);