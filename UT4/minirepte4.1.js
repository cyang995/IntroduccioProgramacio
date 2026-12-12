const prompt = require('prompt-sync')();

// Parte 1
console.log("===MONITOR DE CONEXIÓ===");

const Min_mesures = 3;
const Max_mesures = 10;
let numMesures;

do {
    numMesures = Number(prompt("Quantes mesures vols introduir? (3-10) "));

    if (numMesures < Min_mesures || numMesures > Max_mesures) {
        console.log("tienes que elegir un num entre 3 y 10");
    }

} while (numMesures < Min_mesures || numMesures > Max_mesures);


// Variables
let perdidos = 0;
let perdidoSeguidos = 0;
let enviados = 0;
let llegado = 0;
let suma = 0;
let minimo = 0;
let maximo = 0;


// Parte 2
for (let i = 1; i <= numMesures; i++) {

    let ping = Number(prompt("Dime el ping: "));

    while (ping < 0) {
        console.log("el ping no puede ser negativo");
        ping = Number(prompt("Dime el ping: "));
    }

    enviados++;


    // Parte 3
    if (ping === 0) {
        perdidos++;
        perdidoSeguidos++;

        console.log("Mesura " + i + ": PERDUT");

        if (perdidoSeguidos === 3) {
            break;
        }

        continue;
    }

    perdidoSeguidos = 0;


    // Parte 4
    llegado++;
    suma = suma + ping;

    if (llegado === 1 || ping < minimo) {
        minimo = ping;
    }

    if (llegado === 1 || ping > maximo) {
        maximo = ping;
    }

    // Grafica
    let barra = "";

    for (let j = 10; j <= ping; j += 10) {
        barra = barra + "#";
    }

    console.log("Mesura " + i + ": " + barra + " " + ping + " ms");
}


// Comprobacion
console.log("Enviats: " + enviados);
console.log("Perduts: " + perdidos);
console.log("Perduts seguits: " + perdidoSeguidos);
console.log("Recibidos: " + llegado);
console.log("Suma: " + suma);
console.log("Minimo: " + minimo);
console.log("Maximo: " + maximo);