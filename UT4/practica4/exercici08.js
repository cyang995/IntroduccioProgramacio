const prompt = require('prompt-sync')();

const CONTRASENA = "SMX2026";

while (true) {
    let contrasena = prompt("Introduce la contraseña: ");

    if (contrasena === CONTRASENA) {
        console.log("Acceso autorizado!");
        break;
    }
    else {
        console.log("Contraseña incorrecta.");
    }
}
