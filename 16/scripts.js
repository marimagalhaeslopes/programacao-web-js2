const trabalhadores = [];

while (true) {
    const pessoa = [];
    const salario = Number(prompt("Informe o salário"));
    const nome = prompt("Informe o nome");

    pessoa.push(salario, nome);
    trabalhadores.push(pessoa);

    const more = confirm("Quer adicionar mais pessoas?");
    if (!more) break;
}
trabalhadores.sort((a, b) => b[0] - a[0]);
alert("Maior salário: " + trabalhadores[0][1] + " (R$ " + trabalhadores[0][0] + ",00)");