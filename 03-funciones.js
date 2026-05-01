// ============================================
// EJERCICIOS 3: FUNCIONES
// ============================================

// --- EJERCICIO 3.1 ---
// Crea una función 'saludar' que reciba un nombre y devuelva "Hola, [nombre]!".
// Llámala con tu nombre e imprime el resultado.

// Tu código aquí:

// --- EJERCICIO 3.2 ---
// Crea una función 'sumar' que reciba dos números y devuelva su suma.

// Tu código aquí:

// --- EJERCICIO 3.3 ---
// Crea una función 'esPar' que reciba un número y devuelva true si es par, false si es impar.

// Tu código aquí:

// --- EJERCICIO 3.4 ---
// Crea una función 'convertirCelsiusAFahrenheit' que reciba grados Celsius
// y devuelva grados Fahrenheit. Fórmula: (C * 9/5) + 32

// Tu código aquí:

// --- EJERCICIO 3.5 ---
// Crea una función 'areaRectangulo' con parámetros base=10 y altura=5 (por defecto).

// Tu código aquí:

// --- EJERCICIO 3.6 ---
// Crea una función 'contarCaracteres' que reciba un string y devuelva su longitud.

// Tu código aquí:

// --- EJERCICIO 3.7 ---
// Crea una función flecha 'multiplicar' que reciba dos números y devuelva el producto.

// Tu código aquí:

// --- EJERCICIO 3.8 ---
// Crea una función 'calcularPromedio' que reciba un array de números y devuelva el promedio.

// Tu código aquí:

// --- EJERCICIO 3.9 ---
// Crea una función 'obtenerMayor' que reciba tres números y devuelva el mayor.

// Tu código aquí:
function obtenerMayor(n1, n2, n3) {}

// --- EJERCICIO 3.10 ---
// Crea una función 'esPalindromo' que reciba un string y devuelva true
// si es un palíndromo (se lee igual al revés), false en caso contrario.
// Ignora mayúsculas y espacios.
// Tu código aquí:
function esPalindromo(cadena) {
  let len = String(cadena).length;
  let isPal = false;

  for (let i = 0; i < len; i++) {
    char_a = cadena.charAt(i);
    char_b = cadena.charAt(len - 1 - i);

    if (char_a == char_b) {
      isPal = true;
    } else {
      isPal = false;
    }
  }

  console.log(`ispal = ${isPal}`);
  /*   for (let i = len; i >= 0; i--) {
    console.log(`${String(cadena).charAt(i)}`);
  }
 */
}

esPalindromo("agustin");
esPalindromo("agustinnitsuga");
