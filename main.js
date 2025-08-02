// Variables y constantes
const productos = [
    { nombre: "Camiseta", precio: 10000 },
    { nombre: "Pantalón", precio: 20000 },
    { nombre: "Zapatos", precio: 30000 }
];
let carrito = [];
const DESCUENTO = 0.1; // 10%

// Función 1: Mostrar productos
function mostrarProductos() {
    console.log("=== Lista de productos ===");
    let lista = "";
    for (let i = 0; i < productos.length; i++) {
        lista += `${i + 1}. ${productos[i].nombre} - $${productos[i].precio}\n`;
    }
    alert("Bienvenido a la tienda.\n" + lista);
}

// Función 2: Agregar producto al carrito
function agregarProducto() {
    let opcion = parseInt(prompt("Ingrese el número del producto que desea comprar (1-3):"));
    
    if (opcion >= 1 && opcion <= productos.length) {
        carrito.push(productos[opcion - 1]);
        console.log(`Producto agregado: ${productos[opcion - 1].nombre}`);
        alert(`Agregaste ${productos[opcion - 1].nombre} al carrito.`);
    } else {
        alert("Opción no válida.");
    }
}

// Función 3: Calcular total con posible descuento
function calcularTotal() {
    let total = 0;
    for (let i = 0; i < carrito.length; i++) {
        total += carrito[i].precio;
    }

    let aplicarDescuento = confirm("¿Tienes un cupón de descuento?");
    if (aplicarDescuento) {
        total = total - (total * DESCUENTO);
        alert("Se aplicó un 10% de descuento.");
    }

    console.log(`Total a pagar: $${total}`);
    alert(`El total de tu compra es: $${total}`);
}

// Simulación de compra
mostrarProductos();

let continuar = true;
while (continuar) {
    agregarProducto();
    continuar = confirm("¿Deseas agregar otro producto?");
}

calcularTotal();
