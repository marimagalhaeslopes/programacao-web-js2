const salario = [];
salario.push(2589, 7845, 1698, 4569, 7845);
let soma = 0

for(let i = 0; i < salario.length; i++){
    soma += salario[i];    
}

let media = soma / salario.length;
 console.log(media)