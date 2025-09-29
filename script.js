// Simulador de compras - Ballester

let canasto = [];
let total = 0;

function agregarProducto() {
    let nombre = prompt("Ingrese el nombre del producto:");
    let precio = parseInt(prompt("Ingrese el precio del producto (entero):"));

    if (nombre && !isNaN(precio)) {
        canasto.push({ nombre, precio });
        total += precio;
        alert(`Producto agregado: ${nombre} - $${precio}`);
    } else {
        alert("Entrada inválida. Intente nuevamente.");
    }
}

function mostrarCanasto() {
    if (canasto.length === 0) {
        alert("El canasto está vacío.");
        return;
    }

    let detalle = "Detalle del Canasto:\n";
    canasto.forEach((item, index) => {
        detalle += `${index + 1}. ${item.nombre} - $${item.precio}\n`;
    });
    detalle += `---------------------\nTotal: $${total}`;

    alert(detalle);
}

// Ciclo de interacción
let continuar = true;

while (continuar) {
    let opcion = prompt("¿Qué desea hacer?\n1. Agregar producto\n2. Mostrar canasto\n3. Salir");

    switch (opcion) {
        case "1":
            agregarProducto();
            break;
        case "2":
            mostrarCanasto();
            break;
        case "3":
            continuar = false;
            alert("Gracias por usar el simulador - Ballester");
            break;
        default:
            alert("Opción inválida. Intente nuevamente.");
    }
}
