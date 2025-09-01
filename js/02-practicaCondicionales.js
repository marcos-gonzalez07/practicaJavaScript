// diseñar un programa que solicite una edad y diga si podemos votar o no
// menores de 15 años no pueden votar
// entre 18 y 69 años estamos obligados a votar
//entre 16 y 17 años y mayores de 70 es optativo

let edad = parseInt(prompt("ingresa tu edad"))
console.log (edad)

if(edad <= 15){
    document.writeln("no podés votar")
}else{
    if( edad >= 18 && edad <= 69){
    document.writeln("estás obligado a votar")    
}else{
    document.writeln("podés votar si querés")
}
}