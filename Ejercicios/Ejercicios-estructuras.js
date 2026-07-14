/*
Clase 28 - Ejercicios: Estructuras
Vídeo: https://youtu.be/1glVfFxj8a4?t=11451
*/

// 1. Crea un array que almacene cinco animales
let animales = ["Perro", "Gato", "Vaca", "Loro", "Escorpion"]

// 2. Añade dos más. Uno al principio y otro al final
animales.push("Escalopendra")
animales.unshift("Tigre")
// 3. Elimina el que se encuentra en tercera posición
animales.pop(3)
// 4. Crea un set que almacene cinco libros
const miSet = new Set(["Libro1", "Libro2", "Libro3", "Libro4","Libro5"])

// 5. Añade dos más. Uno de ellos repetido
miSet.add("Libro6", "Libro4")
// 6. Elimina uno concreto a tu elección
miSet.delete("Libro2")
// 7. Crea un mapa que asocie el número del mes a su nombre
const miMapa = new Map()
miMapa.set({
    1: "Enero",
    2: "Febrero",
    3: "Marzo",
    4: "Abril",
    5: "Mayo",
    6: "Junio",
    7: "Julio",
    8: "Agosto",
    9: "Septiembre",
    10: "Octubre",
    11: "Noviembre",
    12: "Diciembre"
})
// 8. Comprueba si el mes número 5 existe en el map e imprime su valor
if (miMapa.has(5)) {
    console.log(miMapa.get(5))
}
// 9. Añade al mapa una clave con un array que almacene los meses de verano
mesesVerano = ["Junio", "Julio", "Agosto"]
miMapa.set("Meses de verano", mesesVerano)

// 10. Crea un Array, transfórmalo a un Set y almacénalo en un Map
let array = [1, 2, 3, 4, 5]
let set = new Set(array)
let map = new Map()
map.set("miSet", set)