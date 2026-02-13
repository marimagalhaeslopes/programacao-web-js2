let contador = 0;
const chance = Math.random();

while (true) {
    if (chance < 0.10) {
        console.log("Loop finalizado!");
        break;
    }
    if (chance < 0.75) {
        contador++;
    }

    console.log(`Contador: ${contador}`);
}