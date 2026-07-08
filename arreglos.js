// ============================================================================
// EJERCICIOS SOBRE ARREGLOS Y OBJETOS EN JAVASCRIPT
// ============================================================================
// Todos los ejercicios están listos para ejecutar en la consola del navegador

console.log("========== EJERCICIO 1: Lista de asistencia ==========");
// Crear un arreglo con cinco nombres de aprendices
const asistencia = ["Juan", "María", "Carlos", "Ana", "Pedro"];
console.log("Arreglo inicial:", asistencia);

// Agregar un nuevo nombre al final con push()
asistencia.push("Laura");
console.log("Después de agregar 'Laura':", asistencia);

// Eliminar el primer elemento con shift()
const nombreEliminado = asistencia.shift();
console.log("Nombre eliminado (primero):", nombreEliminado);
console.log("Arreglo después de shift():", asistencia);

// Mostrar la cantidad total de nombres
console.log("Cantidad total de nombres:", asistencia.length);
console.log("");

// ============================================================================
console.log("========== EJERCICIO 2: Inventario de frutas ==========");
// Arreglo inicial de frutas
let frutas = ["Manzana", "Pera", "Uva"];
console.log("Arreglo inicial:", frutas);

// Agregar "Banano" al inicio con unshift()
frutas.unshift("Banano");
console.log("Después de agregar 'Banano' al inicio:", frutas);

// Retirar el último elemento con pop()
const ultimaFruta = frutas.pop();
console.log("Elemento retirado (último):", ultimaFruta);
console.log("Arreglo final:", frutas);

// Recorrer el arreglo usando for...of
console.log("Recorriendo el arreglo con for...of:");
for (const fruta of frutas) {
    // En cada iteración, mostrar el elemento actual
    console.log("  -", fruta);
}
console.log("");

// ============================================================================
console.log("========== EJERCICIO 3: Notas de actividades ==========");
// Crear un arreglo con seis notas numéricas
const notas = [8.5, 9.0, 7.5, 8.0, 9.5, 8.2];
console.log("Notas:", notas);

// Recorrer el arreglo usando for (no forEach ni funciones externas)
// Inicializar una variable para almacenar la suma
let suma = 0;
// Iterar desde el índice 0 hasta el final del arreglo
for (let i = 0; i < notas.length; i++) {
    // Sumar cada nota a la variable suma
    suma = suma + notas[i];
}

// Calcular el promedio dividiendo la suma entre la cantidad de notas
const promedio = suma / notas.length;
console.log("Suma total de notas:", suma);
console.log("Promedio:", promedio);
console.log("");

// ============================================================================
console.log("========== EJERCICIO 4: Características de un celular ==========");
// Crear un objeto llamado celular con propiedades específicas
const celular = {
    marca: "Samsung",      // Marca del teléfono
    modelo: "Galaxy A12",  // Modelo específico
    año: 2021,             // Año de fabricación
    estado: "Excelente"    // Condición del dispositivo
};

// Mostrar cada propiedad de forma individual usando notación de punto
console.log("Marca:", celular.marca);
console.log("Modelo:", celular.modelo);
console.log("Año:", celular.año);
console.log("Estado:", celular.estado);
console.log("");

// ============================================================================
console.log("========== EJERCICIO 5: Lista de tareas ==========");
// Crear un arreglo vacío llamado tareas
const tareas = [];
console.log("Arreglo inicial (vacío):", tareas);

// Agregar tres actividades usando push()
tareas.push("Estudiar JavaScript");
console.log("Después de agregar primera tarea:", tareas);

tareas.push("Hacer ejercicios");
console.log("Después de agregar segunda tarea:", tareas);

tareas.push("Revisar código");
console.log("Después de agregar tercera tarea:", tareas);

// Eliminar la última tarea con pop()
const tareaEliminada = tareas.pop();
console.log("Tarea eliminada:", tareaEliminada);
console.log("Resultado final:", tareas);
console.log("");

// ============================================================================
console.log("========== EJERCICIO 6: Describiendo un objeto personal ==========");
// Crear un objeto que representa algo que se lleva todos los días
const mochila = {
    tipo: "Mochila",           // Tipo de objeto
    color: "Azul marino",      // Color principal
    capacidad: "25 litros",    // Capacidad de almacenamiento
    material: "Poliéster",     // Material de fabricación
    peso: "0.5 kg"             // Peso aproximado
};

console.log("Objeto mochila:");
// Recorrer claves y valores usando for...of sobre Object.entries()
for (const [clave, valor] of Object.entries(mochila)) {
    // Object.entries() devuelve un arreglo de [clave, valor]
    // Desestructuramos en clave y valor para acceso fácil
    console.log(`  ${clave}: ${valor}`);
}
console.log("");

// ============================================================================
console.log("========== EJERCICIO 7: Control de edades ==========");
// Crear un arreglo con edades de cinco personas
const edades = [15, 25, 18, 17, 22];
console.log("Edades originales:", edades);

// Recorrer usando for...of y mostrar solo edades >= 18
console.log("Personas mayores de edad (≥ 18 años):");
for (const edad of edades) {
    // Verificar si la edad es mayor o igual a 18
    if (edad >= 18) {
        // Mostrar solo las edades que cumplen la condición
        console.log("  - Edad:", edad);
    }
}
console.log("");

// ============================================================================
console.log("========== EJERCICIO 8: Registro de un libro ==========");
// Crear un objeto llamado libro con propiedades específicas
const libro = {
    título: "Cien años de soledad",     // Nombre del libro
    autor: "Gabriel García Márquez",    // Nombre del autor
    "número de páginas": 427,            // Cantidad de páginas
    género: "Realismo mágico"            // Género literario
};

// Imprimir un mensaje descriptivo que incluya todas las propiedades
console.log(
    `El libro '${libro.título}' del autor ${libro.autor} ` +
    `pertenece al género ${libro.género} y tiene ${libro["número de páginas"]} páginas.`
);
console.log("");

// ============================================================================
console.log("========== EJERCICIO 9: Arreglo de objetos (integración) ==========");
// Crear un arreglo llamado productos con tres objetos
const productos = [
    {
        nombre: "Laptop",           // Nombre del producto
        precio: 1200000,            // Precio en pesos
        disponibilidad: true        // Si está disponible o no
    },
    {
        nombre: "Mouse inalámbrico",
        precio: 45000,
        disponibilidad: true
    },
    {
        nombre: "Teclado mecánico",
        precio: 350000,
        disponibilidad: false
    }
];

// Recorrer el arreglo y mostrar solo el nombre de cada producto
console.log("Listado de productos:");
for (let i = 0; i < productos.length; i++) {
    // Acceder a la propiedad nombre del objeto actual
    console.log(`  ${i + 1}. ${productos[i].nombre}`);
}
console.log("");

// ============================================================================
console.log("========== EJERCICIO 10: Clasificación por tipo de estructura ==========");

// --- a. Lista de colores favoritos ---
console.log("a) Lista de colores favoritos:");
console.log("   Estructura: ARREGLO");
console.log("   Justificación: Es una colección de elementos del mismo tipo sin " +
            "propiedades adicionales. Un arreglo es ideal para listas ordenadas.");
// Código ejemplo
const coloresFavoritos = ["Azul", "Verde", "Rojo", "Negro"];
console.log("   Ejemplo:", coloresFavoritos);
console.log("");

// --- b. Información completa de un estudiante ---
console.log("b) Información completa de un estudiante:");
console.log("   Estructura: OBJETO");
console.log("   Justificación: Necesita múltiples propiedades con valores diferentes " +
            "(nombre, matrícula, promedio, etc.). El objeto permite asociar datos relacionados.");
// Código ejemplo
const estudiante = {
    nombre: "Jesús Manuel",
    matrícula: "201934206",
    promedio: 8.7,
    semestre: 4
};
console.log("   Ejemplo:", estudiante);
console.log("");

// --- c. Precios de diferentes camisetas ---
console.log("c) Precios de diferentes camisetas:");
console.log("   Estructura: OBJETO");
console.log("   Justificación: Aunque son precios, necesitan estar asociados a " +
            "una camiseta específica (S, M, L, XL). El objeto permite esta asociación clave-valor.");
// Código ejemplo
const preciosCamisetas = {
    pequeña: 35000,
    mediana: 40000,
    grande: 45000,
    extragrande: 50000
};
console.log("   Ejemplo:", preciosCamisetas);
console.log("");

// --- d. Descripción de un computador portátil ---
console.log("d) Descripción de un computador portátil:");
console.log("   Estructura: OBJETO");
console.log("   Justificación: Un computador tiene múltiples características " +
            "específicas (procesador, RAM, disco, pantalla, etc.) que forman una unidad completa. " +
            "El objeto es la estructura perfecta.");
// Código ejemplo
const computadorPortatil = {
    marca: "Dell",
    modelo: "Inspiron 15",
    procesador: "Intel Core i7",
    memoriaRAM: "16GB",
    almacenamiento: "512GB SSD",
    pantalla: "15.6 pulgadas"
};
console.log("   Ejemplo:", computadorPortatil);
console.log("");

// ============================================================================
console.log("✓ Todos los ejercicios han sido ejecutados exitosamente.");
console.log("✓ Revisa la consola para ver todos los resultados.");
