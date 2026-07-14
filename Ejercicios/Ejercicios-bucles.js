/*
Clase 30 - Ejercicios: Bucles
Vídeo: https://youtu.be/1glVfFxj8a4?t=12732
*/

// NOTA: Explora diferentes sintaxis de bucles para resolver los ejercicios

// 1. Crea un bucle que imprima los números del 1 al 20
/* for(let i = 0; i <= 20; i++){
    console.log(i)
}
let i = 0

do{
    console.log(i)
    i++
}while(i <= 20)
i = 0
while(i<=20){
    console.log(i)
    i++
} */
// 2. Crea un bucle que sume todos los números del 1 al 100 y muestre el resultado
let suma = 0
for(let i = 1; i <= 100; i++){
    suma = suma + i;
}
console.log("resultado: " + suma)
// 3. Crea un bucle que imprima todos los números pares entre 1 y 50
for(let i = 1; i<=50; i++){
    if(i % 2 === 0){
        console.log("par: " + i)
    }
}
console.log("----------------")
// 4. Dado un array de nombres, usa un bucle para imprimir cada nombre en la consola
const nombres = ["Juan", "María", "Pedro", "Ana"]
for(let i = 0; i < nombres.length; i++){
    console.log(nombres[i])
}
console.log("----------------")
// 5. Escribe un bucle que cuente el número de vocales en una cadena de texto
let cadena = "Daniel"
let totalVocales = 0
for(let i = 1; i <= cadena.length; i++){
    totalVocales = i
}
console.log(cadena + " tiene "+totalVocales + " vocales")
console.log("----------------")
// 6. Dado un array de números, usa un bucle para multiplicar todos los números y mostrar el producto
const numeros = [23,21,45,56]
let producto = 1 // ERROR QUE TUVE SI LO INICIAS EN CERO DA 0

for(let i = 0; i < numeros.length; i++){
    console.log(numeros[i])
    producto = numeros[i] * producto
}
console.log("Producto: "+producto)
console.log("----------------")
// 7. Escribe un bucle que imprima la tabla de multiplicar del 5
let productomp = 0
for(let i = 0; i <= 10; i++){
    productomp = i * 5
    console.log(i + " x " + "5 " + "= " + productomp)
}
console.log("----------------")
// 8. Usa un bucle para invertir una cadena de texto

// 9. Usa un bucle para generar los primeros 10 números de la secuencia de Fibonacci

// 10. Dado un array de números, usa un bucle para crear un nuevo array que contenga solo los números mayores a 10
const numeros2 = [5,10,45,21,8,9]
const numerosMayores = []
console.log(numeros2)
/* for(let i = 0; i < numeros2.length; i++){
    if(numeros2[i] > 10){
        numerosMayores.push(numeros2[i])
    }
} */

// MODERNO USANDO FOR OF
for(const numero of numeros2){
    if(numero > 10){
        numerosMayores.push(numero)
    }
}
console.log("Los mayores de 10 son: " + numerosMayores)