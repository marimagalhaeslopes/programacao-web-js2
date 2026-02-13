const sequeciaFibonacci = [0, 1];
while(sequeciaFibonacci[sequeciaFibonacci.length - 1] < 55){
    let ult = sequeciaFibonacci[sequeciaFibonacci.length - 1]
    let penult = sequeciaFibonacci[sequeciaFibonacci.length - 2]
    let prox = ult + penult;
    sequeciaFibonacci.push(prox);
}

console.log(sequeciaFibonacci)