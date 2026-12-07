const prompt = require('prompt-sync')();

let opcion;

do {
    console.log("===== NETLLEVANT =====");
    console.log("1. Consultar ordenadores");
    console.log("2. Consultar perifericos");
    console.log("3. Consultar servicios tecnicos");
    console.log("0. Salir");

    opcion = Number(prompt("Elige una opcion: "));

    switch (opcion) {
        case 1:
            console.log("Has seleccionado ordenadores.");
            break;

        case 2:
            console.log("Has seleccionado perifericos.");
            break;

        case 3:
            console.log("Has seleccionado servicios tecnicos.");
            break;

        case 0:
            console.log("Gracias por visitar NETLLEVANT!");
            break;

        default:
            console.log("Opcion no valida.");
    }

} while (opcion !== 0);