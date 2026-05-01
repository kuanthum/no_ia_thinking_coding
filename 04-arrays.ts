// ============================================
// ============================================

// --- EJERCICIO 4.1 ---
// Crea un array con 5 frutas. Imprime el primero, el último y la longitud.

// Tu código aquí:
let frutasArray = ["manzana", "naranja", "limon", "tomate", "cereza"];
/* console.log(`${frutasArray[0]}`);
console.log(`${frutasArray[frutasArray.length - 1]}`);
console.log(`${frutasArray.length}`);
*/

// --- EJERCICIO 4.2 ---
// Usa .push() para agregar una fruta al final del array del ejercicio anterior.
// Usa .pop() para quitarla. Imprime el array después de cada operación.

// Tu código aquí:
frutasArray.push("banana");
//console.log(frutasArray);
frutasArray.pop();
//console.log(frutasArray);

// --- EJERCICIO 4.3 ---
// Usa .unshift() y .shift() para agregar y quitar un elemento al inicio de un array.

// Tu código aquí:
frutasArray.unshift("banana");
//console.log(frutasArray);
frutasArray.shift();
//console.log(frutasArray);

// --- EJERCICIO 4.4 ---
// Dado el array [3, 1, 4, 1, 5, 9, 2, 6]:
// a) Ordenarlo de menor a mayor (modificar el original).
// b) Crear una copia ordenada sin modificar el original.
// c) Invertir el orden.

let numeros = [3, 1, 4, 1, 5, 9, 2, 6];
let orderNum = [];
let bIsOrdered = false;

while (!bIsOrdered) {
  bIsOrdered = true;
  for (let i in numeros) {
    if (+i == numeros.length - 1) {
      //console.log("breaking");
      break;
    }
    let a = numeros[i];
    let b = numeros[+i + 1];

    if (a > b) {
      let buffer = numeros[i];
      numeros[i] = numeros[+i + 1];
      numeros[+i + 1] = buffer;
      //console.log(numeros);
      bIsOrdered = false;
    }
  }
}

// Tu código aquí:

// --- EJERCICIO 4.5 ---
// Usa .map() para duplicar cada número del array [1, 2, 3, 4, 5].

// Tu código aquí:

let arreglo = [1, 2, 3, 4, 5];
arreglo = arreglo.map((x) => x * 2);

// --- EJERCICIO 4.6 ---
// Usa .filter() para quedarte solo con los números pares de [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].
let toFilter = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
//console.log(toFilter);
let filtered = toFilter.filter((x) => x % 2 == 0);
//console.log(filtered);
//console.log(typeof (2 % 2));
//console.log(typeof (2 == 2));
// Tu código aquí:

// --- EJERCICIO 4.7 ---
// Usa .find() para encontrar el primer número mayor que 5 en [1, 3, 5, 7, 9].
let array_2 = [1, 3, 5, 7, 9];
//console.log(array_2.find((x) => x > 5));

// Tu código aquí:

// --- EJERCICIO 4.8 ---
// Usa .reduce() para sumar todos los números de [10, 20, 30, 40].
let toReduce: number[] = [10, 20, 30, 40];
let sum = toReduce.reduce((acc, i) => acc + i);
//console.log(sum);

// Tu código aquí:

// --- EJERCICIO 4.9 ---
// Usa .forEach() para imprimir cada elemento de ['a', 'b', 'c', 'd'] con su índice.
let toLoop: string[] = ["a", "b", "c", "d"];
//toLoop.forEach((el, i) => console.log(el, i));
// Tu código aquí:

// --- EJERCICIO 4.10 ---
// Dado un array de nombres, usa .map() para crear un array de saludos:
// ["Ana", "Luis"] → ["Hola Ana", "Hola Luis"]

let nombres = ["Ana", "Luis", "María", "Carlos"];

// Tu código aquí:

let result = nombres.map((x) => "Hola" + x);
console.log(result);
