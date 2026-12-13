const prompt = require('prompt-sync')();

// Parte 1
console.log("=== PLAN DE DIRECCIONAMIENTO ===");

const MIN_OCTETO = 0;
const MAX_OCTETO = 255;
const MIN_AULAS = 1;
const MAX_AULAS = 4;
const MIN_EQUIPOS = 1;
const MAX_EQUIPOS = 30;

let octeto;
let aulas;
let equipos;

do {
    octeto = Number(prompt("Tercer octeto: "));
} while (octeto < MIN_OCTETO || octeto > MAX_OCTETO || !Number.isInteger(octeto));

do {
    aulas = Number(prompt("Numero de aulas: "));
} while (aulas < MIN_AULAS || aulas > MAX_AULAS || !Number.isInteger(aulas));

do {
    equipos = Number(prompt("Equipos por aula: "));
} while (equipos < MIN_EQUIPOS || equipos > MAX_EQUIPOS || !Number.isInteger(equipos));

console.log("Red: 192.168." + octeto + ".0/24");
console.log("Router: 192.168." + octeto + ".1");


// Parte 2
for (let a = 1; a <= aulas; a++) {

    let nombre;

    switch (a) {
        case 1:
            nombre = "Redes";
            break;

        case 2:
            nombre = "Sistemas";
            break;

        case 3:
            nombre = "Programacion";
            break;

        case 4:
            nombre = "Taller";
            break;
    }

    console.log("--- AULA " + a + " - " + nombre + " ---");

    let bloque = a * 50;

    console.log("Impresora: 192.168." + octeto + "." + bloque);

    for (let e = 1; e <= equipos; e++) {

        let numero;

        if (e < 10) {
            numero = "0" + e;
        }
        else {
            numero = e;
        }

        let ip = bloque + e;

        console.log("A" + a + "-PC" + numero + " -> 192.168." + octeto + "." + ip);
    }


    // Parte 3
    console.log("Distribucion:");

    for (let primero = 1; primero <= equipos; primero = primero + 5) {

        let fila = "";

        for (let e = primero; e < primero + 5 && e <= equipos; e++) {

            let numero;

            if (e < 10) {
                numero = "0" + e;
            }
            else {
                numero = e;
            }

            fila = fila + "[" + numero + "]";
        }

        console.log(fila);
    }
}


// Parte 4
let totalEquipos = aulas * equipos;
let ocupadas = totalEquipos + aulas + 1;
let libres = 254 - ocupadas;

console.log("--- RESUMEN ---");
console.log("Equipos: " + totalEquipos);
console.log("Direcciones ocupadas: " + ocupadas);
console.log("Direcciones libres: " + libres);