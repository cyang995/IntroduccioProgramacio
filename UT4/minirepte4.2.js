const prompt = require('prompt-sync')();

// Variables
let articulos = 0;
let importe = 0;
let opcion;

// Parte 1
do {
    console.log("=== CAJA NETLLEVANT ===");
    console.log("1. Añadir producto");
    console.log("2. Ver ticket");
    console.log("3. Vaciar ticket");
    console.log("0. Cobrar y salir");

    opcion = Number(prompt("Elige una opcion: "));

    switch (opcion) {
        case 1:

            // Parte 2 
            console.log("--- CATALOGO ---");

            for (let codigo = 1; codigo <= 5; codigo++) {

                let nombre;
                let precio;

                switch (codigo) {
                    case 1:
                        nombre = "Raton";
                        precio = 15;
                        break;

                    case 2:
                        nombre = "Teclado";
                        precio = 25;
                        break;

                    case 3:
                        nombre = "Auriculares";
                        precio = 40;
                        break;

                    case 4:
                        nombre = "Cable HDMI";
                        precio = 8;
                        break;

                    case 5:
                        nombre = "Memoria USB";
                        precio = 12;
                        break;
                }

                console.log(codigo + ". " + nombre + " - " + precio + " €");
            }

            // Parte 3
            let producto = Number(prompt("Codigo del producto: "));

            while (producto < 1 || producto > 5 || !Number.isInteger(producto)) {
                console.log("Codigo no valido.");
                producto = Number(prompt("Codigo del producto: "));
            }

            // Pedir cantidad
            let cantidad = Number(prompt("Cantidad: "));

            while (cantidad < 1 || !Number.isInteger(cantidad)) {
                console.log("La cantidad tiene que ser un entero de 1 o mas.");
                cantidad = Number(prompt("Cantidad: "));
            }

            let nombre;
            let precio;

            switch (producto) {
                case 1:
                    nombre = "Raton";
                    precio = 15;
                    break;

                case 2:
                    nombre = "Teclado";
                    precio = 25;
                    break;

                case 3:
                    nombre = "Auriculares";
                    precio = 40;
                    break;

                case 4:
                    nombre = "Cable HDMI";
                    precio = 8;
                    break;

                case 5:
                    nombre = "Memoria USB";
                    precio = 12;
                    break;
            }

            // Calcular y acumular
            let subtotal = cantidad * precio;

            articulos = articulos + cantidad;
            importe = importe + subtotal;

            console.log("Añadido: " + cantidad + " x " + nombre + " = " + subtotal + " €");

            break;

        // Ver ticket
        case 2:
            console.log("Ticket: " + articulos + " articulos - " + importe + " €");
            break;

        // Vaciar ticket
        case 3:
            articulos = 0;
            importe = 0;

            console.log("Ticket vaciado");
            break;

        // Salir del menu
        case 0:
            break;

        default:
            console.log("Opcion no valida");
    }

} while (opcion !== 0);


// Parte 4 
if (articulos === 0) {
    console.log("No hay ningun producto en el ticket. Hasta pronto!");
}
else {
    let descuento = 0;

    if (importe >= 100) {
        descuento = 10;
    }
    else if (importe >= 50) {
        descuento = 5;
    }

    let total = importe - descuento;

    console.log("--- COBRO ---");
    console.log("Articulos: " + articulos);
    console.log("Importe: " + importe + " €");
    console.log("Descuento: -" + descuento + " €");
    console.log("TOTAL A PAGAR: " + total + " €");


    // Parte 5
    let pagado = Number(prompt("Importe entregado por el cliente: "));

    while (pagado < total || !Number.isFinite(pagado)) {
        if (!Number.isFinite(pagado)) {
            console.log("Importe no valido.");
        }
        else {
            console.log("Importe insuficiente. Faltan " + (total - pagado) + " €.");
        }

        pagado = Number(prompt("Importe entregado por el cliente: "));
    }

    let cambio = pagado - total;

    console.log("Cambio: " + cambio + " €");
    console.log("Gracias por la compra!");
}