const prompt = require('prompt-sync')();

const CONTRASENA = "LLEVANT";
let intentos = 1;
let acceso = false;

while (intentos <= 5) {

    console.log("Intento " + intentos + " de 5");

    let contrasena = prompt("introduce la contraseña: ");

    if (contrasena === CONTRASENA) {
        console.log("acceso autorizado!");
        acceso = true;
        break;
    }
    else {
        console.log("contraseña incorrecta.");
    }

    intentos++;
}

if (acceso === false) {
    console.log("acceso bloqueado");
}
