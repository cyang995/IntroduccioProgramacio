const prompt = require('prompt-sync')();
let num = Number(prompt("introduce un numero: "));
let suma = 0;
let i = 1;
while (i <= num) {
    suma += i;
    i++;
}

console.log("La suma de los numeros del 1 al " + num + " es: " + suma);