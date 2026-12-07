const prompt = require('prompt-sync')();
let positius = 0;
let negatius = 0;
let zeros = 0;

for (i = 1; i <= 10; i++) {
    let numero = Number(prompt("Dime un numero: "))

    if (numero > 0) {
        positius++;
    }
    else if (numero < 0) {
        negatius++;
    }
    else {
        zeros++;
    }
}
console.log("Numeros positius: " + positius);
console.log("Numeros negatius: " + negatius);
console.log("Zeros: " + zeros);