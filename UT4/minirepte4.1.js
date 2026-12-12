const prompt = require('prompt-sync')();

// Parte 1
console.log("=== MONITOR DE CONEXION ===");

const MIN = 3;
const MAX = 10;
let numMedidas;

do {
    numMedidas = Number(prompt("Cuantas medidas quieres hacer (3-10)? "));

    if (numMedidas < MIN || numMedidas > MAX || !Number.isInteger(numMedidas)) {
        console.log("Tienes que introducir un numero entre 3 y 10.");
    }

} while (numMedidas < MIN || numMedidas > MAX || !Number.isInteger(numMedidas));


// Variables
let enviados = 0;
let perdidos = 0;
let perdidosSeguidos = 0;
let recibidos = 0;
let suma = 0;
let minimo = 0;
let maximo = 0;


// Parte 2
for (let i = 1; i <= numMedidas; i++) {

    let ping = Number(prompt("Ping de la medida " + i + " (ms, 0 = perdido): "));

    while (ping < 0 || !Number.isFinite(ping)) {
        console.log("El ping tiene que ser un numero valido y no negativo.");
        ping = Number(prompt("Ping de la medida " + i + " (ms, 0 = perdido): "));
    }

    enviados++;


    // Parte 3
    if (ping === 0) {
        perdidos++;
        perdidosSeguidos++;

        console.log("Medida " + i + ": PERDIDO");

        if (perdidosSeguidos === 3) {
            break;
        }

        continue;
    }

    perdidosSeguidos = 0;


    // Parte 4
    recibidos++;
    suma = suma + ping;

    if (recibidos === 1 || ping < minimo) {
        minimo = ping;
    }

    if (recibidos === 1 || ping > maximo) {
        maximo = ping;
    }


    // Grafica
    let barra = "";

    for (let j = 10; j <= ping; j += 10) {
        barra = barra + "#";
    }

    console.log("Medida " + i + ": " + barra + " " + ping + " ms");
}


// Parte 5
console.log("");
console.log("--- RESULTADOS ---");

if (perdidosSeguidos === 3) {
    console.log("Prueba detenida: 3 paquetes perdidos seguidos.");
}

console.log("Paquetes enviados: " + enviados);
console.log("Paquetes recibidos: " + recibidos);

let porcentaje = perdidos / enviados * 100;

console.log("Paquetes perdidos: " + perdidos + " (" + porcentaje + "%)");


//media
let media = 0;

if (recibidos > 0) {
    media = suma / recibidos;

    console.log("Ping minimo: " + minimo + " ms");
    console.log("Ping maximo: " + maximo + " ms");
    console.log("Ping medio: " + media + " ms");
}


// Calidad de conexion
if (recibidos === 0) {
    console.log("Calidad: SIN CONEXION");
}
else if (porcentaje > 20) {
    console.log("Calidad: INESTABLE");
}
else if (media < 50) {
    console.log("Calidad: BUENA");
}
else if (media <= 150) {
    console.log("Calidad: ACEPTABLE");
}
else {
    console.log("Calidad: MALA");
}