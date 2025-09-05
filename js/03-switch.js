// crea un programa donde el usuario ingrese un número y le mostramos por pantalla a que día de la semana corresponde

/* const opcion = parseInt(prompt("ingresa un numero de la semana. si elegís 1=lunes, 2=martes, 3=miercoles, 4=jueves, 5=viernes, 6=sabado, 7=domingo")) */

/* if(opcion === 1) {
    document.writeln("lunes")
} else if(opcion ===2){
    document.writeln("martes")
} else if(opcion ===3){
    document.writeln("miercoles")
} else if(opcion ===4){
    document.writeln("jueves")
} else if(opcion ===5){
    document.writeln("viernes")
} else if(opcion ===6){
    document.writeln("sabado")
} else if(opcion ===7){
    document.writeln("domingo")
} else {
    document.writeln("ingresaste una opción erronea")
} */

/* 
switch(opcion){
    case 1:
        todas las lineas que quiero hacer si la opción es 1;
    break;
    case 2:
        todas las lineas que quiero hacer si la opción es 2;    
    break;
    case n:
        todas las lineas que quiero hacer si la opción es n;
    break;
    default:
        todas las lineas que quiero hacer si la opción no es ninguna de las anteriores;
    break;
}
*/

const opcion = parseInt(
  prompt(
    "ingresa un numero de la semana. si elegís 1=lunes, 2=martes, 3=miercoles, 4=jueves, 5=viernes, 6=sabado, 7=domingo"
  )
);

switch (opcion) {
  case 1:
    document.writeln("lunes");
    break;
  case 2:
    document.writeln("martes");
    break;
  case 3:
    document.writeln("miercoles");
    break;
  case 4:
    document.writeln("jueves");
    break;
  case 5:
    document.writeln("viernes");
    break;
  case 6:
    document.writeln("sabado");
    break;
  case 7:
    document.writeln("domingo");
    break;
  default:
    document.writeln("ingresaste una opción erronea");
    break;
}
