// en este programa calculamos el precio final de un producto después de aplicar un descuento
// ingresar el precio del producto, aplicar un descuento del 25%

const precioProducto = parseFloat(prompt("ingresa el valor del producto"));

let precioFinal = precioProducto;

if( precioProducto > 2000){
    const descuento = precioProducto * 0.25;
    precioFinal = precioProducto - descuento;
    document.writeln(
  `el precio original del producto es de $${precioProducto}, te realizamos un descuento del 25%, por lo tanto el precio final es $${precioFinal}`
);
} else {
    document.writeln(
  `el precio original del producto es de $${precioProducto}`
);
}
console.log(precioProducto + 50);



