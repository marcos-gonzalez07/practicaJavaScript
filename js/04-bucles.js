// estructura de repetición
// tipos de bucles: while, do-while, for

// while - mientras se cumple una condición lógica entonces hace tal tarea

/* 
while(condición lógica){
    todas las líneas de código que planteo repetir varias veces
    agregar una ñínea que haga que la condición lógica deje de cumplirse en algun momento 
}
*/

/* let renglon = 1;
while (renglon <= 5) {
  document.writeln(`<p>renglon numero ${renglon}</p>`);
  renglon++; //renglon = renglon + 1
}
 */

// do-while hacer-mientras

/* 
do{
todas las líneas de código que planteo repetir varias veces
agregar algo que haga que el  bucle se deje de repetir en algun momento
}while(condición lógica)
*/

/* let pasos = 0

do{
    document.writeln(`<p>paso numero ${pasos}</p>`);
    pasos++
}while(pasos < 5)
 */

//for 
/*  
for(incicializar una variable; condición lógica; actualizar la variable para que en un momento deje de  cumplirse la condición lógica){{
    todas las líneas de código que planteao repetir varias veces
}
*/
for(let contador = 10; contador >= 0; contador--){
    document.writeln(`<p>paso numero ${contador}</p>`);
}
