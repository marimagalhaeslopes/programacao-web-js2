let contador = 0;

while (true) {
    contador++;
    console.log(contador);

    let chance = Math.random();

    if (chance < 0.1) { 
        console.log("Loop finalizado!");
        break;
    }
}