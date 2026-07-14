const prompt = require("prompt-sync")();

// Lista (Array)
let listaDeLaCompra = []

// Funciones
function addProducts(product) {
    // Algoritmo:
    do {
        product = prompt("Introduce un producto para añadir a la lista: ")
    } while (product !== null && !isNaN(product));
    listaDeLaCompra.push(product)
    console.log(product+" fue añadido correctamente")
}
function deleteProducts() {
    if (listaDeLaCompra.length === 0) {
        console.log("La lista está vacía.");
        return;
    }

    let product;

    do {
        product = prompt("Introduce un producto para eliminar de la lista:");
    } while (product !== null && !isNaN(product));

    let indice = listaDeLaCompra.indexOf(product);

    if (indice !== -1) {
        listaDeLaCompra.splice(indice, 1);
        console.log(product + " se ha eliminado de la lista.");
    } else {
        console.log("El producto no existe en la lista.");
    }
}
function showProducts() {
    console.log("En la lista tienes:");

    for (let i = 0; i < listaDeLaCompra.length; i++) {
        console.log((i + 1) + ". " + listaDeLaCompra[i]);
    }

    console.log("Hay " + listaDeLaCompra.length + " productos.");
}
function deleteList(){
    // Algoritmo:
    listaDeLaCompra = []
    console.log("La lista ha sido vaciada correctamente")
}
// Menu
//Entorno:
let opcion;
// Algoritmo:
do {
    console.log("--------------------------------------------------")
    console.log("Lista de la compra");
    console.log("1. Añadir producto");
    console.log("2. Eliminar producto");
    console.log("3. Mostrar lista");
    console.log("4. Vaciar lista");
    console.log("5. Salir");
    console.log("--------------------------------------------------")
    opcion = parseInt(prompt("Elige una opción:"));
    console.log("--------------------------------------------------")
    switch (opcion) {
        case 1:
            addProducts()
            break;
        case 2:   
            deleteProducts()         
            break;
        case 3:            
            showProducts()
            break;
        case 4:
            deleteList()            
            break;
        case 5:            
            break;
    }
} while (opcion != 5);