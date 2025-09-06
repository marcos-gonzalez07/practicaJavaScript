// estructura de repetición
// tipos de bucles: while, do-while, for

// while - mientras se cumple una condición lógica entonces hace tal tarea

/* 
while(condición lógica){
    todas las líneas de código que planteo repetir varias veces
    agregar una ñínea que haga que la condición lógica deje de cumplirse en algun momento 
}
*/

let renglon = 1;
while (renglon <= 5) {
  document.writeln(`<p>renglon numero ${renglon}</p>`);
  renglon++; //renglon = renglon + 1
}
