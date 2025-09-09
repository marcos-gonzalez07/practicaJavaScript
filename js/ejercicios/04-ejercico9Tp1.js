//Escribe un programa que pida una frase y escriba las vocales que aparecen
//Nota: Tener en cuenta la función length y substring o charAt (developer mozilla)
// 1- escribe un programa que epida una frase
// 2- preguntar si el primer caracter es una vocal, si lo es lo muestro por la pantalla, sino no hago nada
// 3- preguntar si el segundo caracter es una vocal, si lo es lo muestro por la pantalla, sino no hago nada

const frase = prompt("ingresa una frase").toLowerCase();
//hola mundo
for (let caracter = 0; caracter <= frase.length -1 ; caracter++) {
    console.log(frase.charAt(caracter))
  if (
    frase.charAt(caracter) === "a" ||
    frase.charAt(caracter) === "e" ||
    frase.charAt(caracter) === "i" ||
    frase.charAt(caracter) === "o" ||
    frase.charAt(caracter) === "u"
  ) {
    document.writeln(frase.charAt(caracter));
  }
}
