// !COMPLETADO

// ============================================
// EJERCICIOS 1: VARIABLES Y TIPOS DE DATOS
// ============================================

// --- EJERCICIO 1.1 ---
// Declara una variable llamada 'nombre' con tu nombre y otra 'edad' con tu edad.
// Imprime en consola: "Hola, me llamo [nombre] y tengo [edad] años."

// Tu código aquí:

var nombre = "Agu";
var edad = 35;
//console.log(`Hola, me llamo ${nombre} y tengo ${edad} años.`);

// --- EJERCICIO 1.2 ---
// Declara variables de los siguientes tipos y usa typeof para verificar:
// - string
// - number
// - boolean
// - null
// - undefined
// - un array
// - un objeto

// Tu código aquí:
var texto = "alguna cosa";
var numero = 23;
var booleano = true;
var nulo = null;
var indefinido = undefined;
var arreglo = [1, 2, 3];
var objeto = {
  cosa: "asdf",
  algo: 12,
  ao: [1, 3],
};
/* console.log(
  `${typeof texto} ${typeof numero} ${typeof booleano} ${typeof nulo} ${typeof indefinido} ${typeof arreglo} ${typeof objeto}`,
) */ // --- EJERCICIO 1.3 ---
// ¿Qué crees que imprimirá esto? Descomenta y verifica.
//console.log(typeof null);

// --- EJERCICIO 1.4 ---
// Declara una constante PI con valor 3.14159.
// Intenta reasignarla y observa qué pasa.
// Tu código aquí:

var pi = 3.14159;
pi = 14;

// --- EJERCICIO 1.5 ---
// Convierte el string "42" a number de 3 formas diferentes.

// Tu código aquí:
var cadena = "42";
var parseado = parseInt(cadena);
var operador = +cadena;
var tipo = Number(cadena);
//console.log(`${cadena}, ${parseado}, ${tipo}`);

// --- EJERCICIO 1.6 ---
// Declara una variable 'saludo' con "Hola" y otra 'mundo' con "Mundo".
// Concaténalas de 3 formas diferentes para obtener "Hola Mundo".

// Tu código aquí:
var saludo = "Hola";
var mundo = "Mundo";

var completouno = saludo + " " + mundo;
var completodos = saludo.concat(" ").concat(mundo);
var completotres = [saludo, mundo].join(" ");

console.log(completouno);
console.log(completodos);
console.log(completotres);
