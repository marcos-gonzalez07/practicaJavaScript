// pedir edad al usuario y decir si es mayor de edad
// 18 años o más es mayor


//condiciones simples

/* 
if(condicion){
    código a ejecutar si se cumple la condición
}
 */

//condiciones dobles

/* 
if(condicion){
    código a ejecutar si se cumple la condición
}else{
    código a ejecutar si no se cumple la condición}
 */


    // pedir edad al usuario y decir si es mayor de edad
// 18 años o más es mayor

const edad = parseInt(prompt("ingresa tu edad"))
console.log(edad)

if ( edad >= 18){
    document.writeln("Sos mayor de edaddd")
}else{
    document.writeln("Sos menor de edaddd")
} 