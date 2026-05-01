// ============================================
// EJERCICIOS 6: BUCLES (LOOPS)
// ============================================

// --- EJERCICIO 6.1 ---
// Usa un for loop para imprimir los números del 1 al 10.

// Tu código aquí:
for (let i = 5; i < 11; i++) {
  //console.log(i);
}

// --- EJERCICIO 6.2 ---
// Usa un while loop para imprimir los números del 10 al 1 (descendente).

// Tu código aquí:
let c = 10;
while (c > 0) {
  //console.log(c);
  c--;
}

// --- EJERCICIO 6.3 ---
// Usa un for...of para imprimir cada elemento de ['perro', 'gato', 'conejo', 'pez'].
let arreglo_33: string[] = ["perro", "gato", "conejo", "pez"];

for (let val of arreglo_33) {
  //  console.log(val);
}
// Tu código aquí:

// --- EJERCICIO 6.4 ---
// Usa un for...in para imprimir todas las claves del objeto { a: 1, b: 2, c: 3 }.
let coso = { a: 1, b: 2, c: 3 };
for (let el in coso) {
  //  console.log(el);
}
// Tu código aquí:

// --- EJERCICIO 6.5 ---
// Suma todos los números pares del 1 al 50 usando un loop.
let suma: number = 0;
for (let i = 0; i < 51; i = i + 2) {
  suma = suma + i;
}
//console.log(suma);

// Tu código aquí:

// --- EJERCICIO 6.6 ---
// Dado el array [2, 5, 8, 3, 9, 1], usa un loop para encontrar el número máximo.
// Tu código aquí:

let cosa: number[] = [2, 5, 8, 3, 9, 1, 10, 100, 10487, -2, -1235, 0];
//let cosa: number[] = [5, 3, 45, 1, 0];
let founded = false;
let counter: number = 0;
let max: number = 0;

/* while (!founded) {
  founded = true;

  for (let i in cosa) {
    if (+i == cosa.length - 1) {
      console.log(`i= ${i}`);
      founded = true;
      break;
    }

    let a: number = cosa[i];
    let b: number = cosa[+i + 1];

    console.log(`a = ${a}, b = ${b}, max= ${max}`);

    if (a < b && b > max) {
      max = b;
      founded = false;
      console.log(`new max: ${b}`);
    }
  }
  counter++;
}
console.log(max);
 */ // --- EJERCICIO 6.7 ---
// Crea un loop que imprima la tabla de multiplicar del 5 (del 1 al 10).
//for (let i = 0; i < 10; i++) {}
// Tu código aquí:

// --- EJERCICIO 6.8 ---
// Imprime un patrón de asteriscos:
// *
// **
// ***
// ****
// *****

// Tu código aquí:
let cadena: string = "";

console.log(cadena);
for (let i = 1; i < 6; i++) {
  cadena = cadena.concat("*");
  console.log(cadena);
}

// --- EJERCICIO 6.9 ---
// Dado un array de números, usa un loop para crear un nuevo array
// con solo los números mayores que 5 (sin usar .filter()).

let nums = [1, 6, 3, 8, 2, 9, 4];

// Tu código aquí:

// --- EJERCICIO 6.10 ---
// Usa un do...while para pedir (simular) un número válido entre 1 y 10.
// Simula que el usuario ingresa 12, luego 0, luego 7.

// Tu código aquí:
let ok = false;
do {} while (!ok);
