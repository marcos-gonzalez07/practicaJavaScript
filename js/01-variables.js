// comentario de una línea

/* 
esto es un cometario 
de muchas
lineas
*/

// como mandar msj en javascript
console.log("hola mundo ");
console.info("hola mundo ");
console.warn("hola mundo ");
console.error("hola mundo ");

//mostrar algo en html
document.writeln("hola mundo");
document.writeln("<h1 class='textBlue '>hola mundo</h1>");

// ventanas emergentes
// alert("practica de alert")

// variables var - let - const

const taiga = "https://tree.taiga.io/project/earias08-comision-web16/us/74?kanban-include_attachments=1&kanban-include_tasks=1&kanban-status=10453682"

console.log(taiga); 
document.writeln("<p>" +taiga+ "</p>");
document.writeln(taiga);
document.writeln("un nuevo texto");

let curso = 'fullstack MERN '

document.writeln('<br> '+curso)

curso = 'NextJs ' // string (es texto)

document.writeln('<br> '+curso)

const year = 2025 //number (es numero)

// solicitar al usuario su nombre y saludarlo por pantalla

const nombreUsuario = prompt("ingrese su nombre")

console.log(nombreUsuario)

document.writeln('<br> bienvenido '+nombreUsuario)
document.writeln(`<br> hola ${nombreUsuario} `)