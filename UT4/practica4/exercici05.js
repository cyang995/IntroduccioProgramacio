const prompt = require('prompt-sync')();
let contador = 0;
let suma = 0;
let nota = Number(prompt("Introduce una nota (-1 para terminar): "));

while (nota !== -1) {
    contador++;
    suma += nota;

    nota = Number(prompt("Introduce una nota (-1 para terminar): "));
    if (contador > 0) {
        let media = suma / contador;

        console.log("Numero de notas: " + contador);
        console.log("Suma total: " + suma);
        console.log("Media: " + media);
    }
    else {
        console.log("No se puede calcular la media.");
    }
}