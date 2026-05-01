// ============================================
// EJERCICIOS 2: OPERADORES Y CONDICIONALES
// ============================================

// --- EJERCICIO 2.1 ---
// Declara dos números: a = 10, b = 3.
// Calcula e imprime: suma, resta, multiplicación, división, módulo.

// Tu código aquí:
var a = 10;
var b = 3;

var suma = a + b;
var resta = a - b;
var mul = a * b;
var div = a / b;
var mod = a % b;
/*
console.log(suma);
console.log(resta);
console.log(mul);
console.log(div);
console.log(mod);
*/

// --- EJERCICIO 2.2 ---
// Dado un número 'num', imprime si es positivo, negativo o cero.
// Prueba con: -5, 0, 7.

//let num = 7;

// Tu código aquí:
function getSignt(num) {
  if (num == 0) {
    console.log("es cero");
    return;
  }
  if (num < 0) {
    console.log("es negativo");
  } else {
    console.log("es positivo");
  }
}

/* getSignt(1);
getSignt(0);
getSignt(-2);
*/

// --- EJERCICIO 2.3 ---
// Dado un año, imprime si es bisiesto.
// Un año es bisiesto si:
// - Es divisible por 4, pero no por 100, o
// - Es divisible por 400.

// Tu código aquí:

let anio = 2024;

function isBisiesto(anio) {
  let modulocuatro = anio % 4;
  let modulo100 = anio % 100;

  if (modulocuatro == 0 && modulo100 != 0) {
    console.log("es bisiesto");
  } else {
    console.log("no es bisiesto");
  }
}
/*
isBisiesto(2024);
isBisiesto(2025);
isBisiesto(2026);
isBisiesto(2027);
*/

// --- EJERCICIO 2.4 ---
// Dada una nota (0-100), imprime la calificación:
// 90-100: "A"
// 80-89:  "B"
// 70-79:  "C"
// 60-69:  "D"
// 0-59:   "F"

let nota = 85;

// Tu código aquí:
function calif(nota) {
  if (nota > 100 || nota < 0) {
    return "error";
  }
  if (nota > 90) {
    return "A";
  }
  if (nota > 80) {
    return "B";
  }
  if (nota > 70) {
    return "C";
  }
  if (nota > 60) {
    return "D";
  } else {
    return "F";
  }
}

/* console.log(calif(102));
console.log(calif(95));
console.log(calif(85));
console.log(calif(75));
console.log(calif(65));
console.log(calif(45));
console.log(calif(-2));
 */

// --- EJERCICIO 2.5 ---
// Escribe una expresión ternaria que imprima "Mayor de edad" si edad >= 18,
// y "Menor de edad" en caso contrario.

let edad = 20;

// Tu código aquí:

// --- EJERCICIO 2.6 ---
// Usa switch para imprimir el día de la semana según un número (1-7).
// 1 = Lunes, 7 = Domingo.

let diaNumero = 3;

// Tu código aquí:

function diaSemana(num) {
  if (num <= 0 || num > 7) {
    return console.log("error");
  }

  switch (num) {
    case 1:
      console.log("lunes");
      break;
    case 2:
      console.log("martes");
      break;
    case 3:
      console.log("miercoles");
      break;
    case 4:
      console.log("jueves");
      break;
    case 5:
      console.log("viernes");
      break;
    case 6:
      console.log("sabado");
      break;
    case 7:
      console.log("domingo");
      break;
    default:
      "default";
  }
}

/* diaSemana(0);
diaSemana(1);
diaSemana(2);
diaSemana(3);
diaSemana(4);
diaSemana(5);
diaSemana(6);
diaSemana(7);
diaSemana(8);
 */ // --- EJERCICIO 2.7 ---
// Dados dos números, imprime cuál es el mayor.
// Si son iguales, imprime "Son iguales".

let x = 15;
let y = 10;

// Tu código aquí:
