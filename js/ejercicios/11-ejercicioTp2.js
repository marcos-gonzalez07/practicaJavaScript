//11- Realiza un script que pida por teclado 3 edades y 3 nombres e indique el nombre del mayor.  

const nombre1 = prompt('ingresa tu nombre')
const edad1 = parseInt(prompt('ingresa tu nombre'))


const nombre2 = prompt('ingresa tu nombre')
const edad2 = parseInt(prompt('ingresa tu nombre'))

const nombre3 = prompt('ingresa tu nombre')
const edad3 = parseInt(prompt('ingresa tu nombre'))

console.log(`persona 1: ${nombre1} - edad: ${edad1}`, `persona 1: ${nombre2} - edad: ${edad2}`), `persona 1: ${nombre3} - edad: ${edad3}`
const edadMaxima = Math.max(edad1, edad2, edad3)
console.log(Math.max(edad1, edad2, edad3))

if(edadMaxima === edad1){
    document.writeln(`la persona mas grande es ${nombre1} y tiene ${edad1} años`)
}else if(edadMaxima === edad2){
    document.writeln(`la persona mas grande es ${nombre2} y tiene ${edad2} años`)
}else{
     document.writeln(`la persona mas grande es ${nombre3} y tiene ${edad3} años`)
}