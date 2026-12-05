const prompt = require('prompt-sync')();
let n = Number(prompt("Dime un numero entero y positivo: "))
for (let i = 1; i <= 10; i++ ){
    let multiplicar = (n * i)
    Number(multiplicar)
    console.log(multiplicar)
}
