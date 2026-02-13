
var valores = []

do {   
    var numero = Number(prompt("Informe um número par: "))
    valores.push(numero)

} while (numero % 2 === 0)

    console.log(valores)