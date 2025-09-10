// 10- Realiza un script que pida número de filas y columnas y escriba una tabla. Dentro de cada una de las celdas deberá escribirse un número consecutivo en orden descendente. Si, por ejemplo, la tabla es de 7×5 los números irán del 35 al 1.

const filas = parseInt(prompt("ingresa la cantinad de filas que quieras"))
const columnas = parseInt(prompt("ingresa la cantinad de columnas que quieras"))
let total = filas * columnas

document.writeln(`<table class="table table-striped-columns"> <tbody>`)

for(let indiceFilas = 1; indiceFilas <= filas ;indiceFilas ++){
document.writeln(`<tr>`)
    for(indiceColumnas = 1 ; indiceColumnas <= columnas ; indiceColumnas++){
        document.writeln(`<td>${total--}</td>`)
    }
    // total-- ; total - 1

document.writeln(`</tr>`)
}

document.writeln(`</tbody> </table>`)