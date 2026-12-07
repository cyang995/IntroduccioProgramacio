const prompt = require('prompt-sync')();

let edad;
do {
    edad = Number(prompt("Introduce tu edad: "));

    if (edad < 16 || edad > 100) {
        console.log("Edad incorrecta. Vuelve a intentarlo.");
    }

} while (edad < 16 || edad > 100);
console.log("Edad registrada correctamente!");