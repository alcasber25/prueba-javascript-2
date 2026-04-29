// // EJERCICIO 1

// // Hacer un programa que:

// // Solicite al usuario el ingreso por teclado de 3 notas
// // Saque la media de las notas
// // Muestre por pantalla
// // Si la nota es menor que 5 'SUSPENSO'
// // Si la nota es mayor o igual 5 y menor que 7 'APROBADO'
// // Si es mayor o igual que 7 y menor o igual que 10 'sobresaliente'


// let nota1 = parseInt(Number(prompt("ingresa la primera nota")));
// let nota2 = parseInt(Number(prompt("ingresa la segunda nota")));
// let nota3 = parseInt(Number(prompt("ingresa la tercera nota")))

// function ingresoNotas (nota1 ,nota2 , nota3) {
//     let promedioNotas = (nota1 + nota2+ nota3)/3;
//     if (promedioNotas >= 7 && promedioNotas <= 10) {
//         return `tu nota es ${promedioNotas} y equivale a SOBRESALIENTE`
//     } else if (promedioNotas >= 5 && promedioNotas <7) {
//         return `tu nota es ${promedioNotas} y equivale a APROBADO` 
//     } else {
//         return `tu nota es ${promedioNotas} y equivale a SUSPENSO`
//     }
// }

// console.log (ingresoNotas(nota1 ,nota2 , nota3))


// // EJERCICIO 2

// // Hacer un programa que:

// // Ingreso de un numero por teclado
// // Muestre por pantalla si ese numero es de 1 cifra 2 cifras o 3 cifras

// let numero = prompt("ingresa un número de haste 3 cifras");

// function extensionNumero (numero) {
//     let cifrasNumero = numero.length;
//     if ((numero.length) === 1) {
//         return `${numero} tiene 1 cifra`;
//     } else if ((numero.length) === 2) {
//         return `${numero} tiene 2 cifras`
//     } else if ((numero.length) === 3) {
//         return `${numero} tiene 3 cifras`
//       }  else ((numero.length) > 3)
//     return `${numero} tiene más de 3 cifras`
// }

// console.log (extensionNumero(numero))
  

// // EJERCICIO 3

// // Solicite al usuario que escriba un color. Si ese color existe que lo traduzca al inglés, sino que muestre un mensaje de error

// let color = prompt("ingresa el nombre de un color para traducirlo al inglés.")

// let colores = {
//     rojo: 'red',
//     azul: 'blue',
//     verde: 'green',
//     amarillo: 'yellow',
//     negro: 'black'
// };

// function traducirColor (color) {
//     let colorNuevo = colores [color];
//         return `${color} en inglés es ${colorNuevo}`
//     } 

//     console.log (traducirColor(color))
 

// EJERCICIO 4

// Se solicita al usuario que ingrese por teclado 10 números, el programa devolverá:

// Cuantos son positivos
// Cuantos son negativos
// Cuantos son pares


// let numeroUsuarios = [];

// for(let i = 0; i < 10; i++) {
//     let solicitudNumeros = Number(prompt("ingresa un número"));
//     numeroUsuarios.push(solicitudNumeros)
// }
// function identificarNumeros(lista) {
//     let positivos = lista.filter(n => n > 0).length;
//     let negativos = lista.filter(n => n < 0).length;
//     let pares = lista.filter(n => n % 2 === 0).length;
//     return {
//         positivos: positivos,
//         negativos: negativos,
//         pares: pares
//     };
// }

// let resultado = identificarNumeros(numeroUsuarios);

// console.log (`De los números ingresados ${resultado.positivos} son positivos, ${resultado.negativos} son negativos y ${resultado.pares} son pares`);


// EJERCICIO 5

// Se solicitan 10 números enteros comprendidos entre 1 y 500, estos números se almacenarán en un array.

// Almacenar todos los números en un array
// Almacenar en otro array los números comprendidos entre el 1 y 250
// Almacenar en otro array los números comprendidos entre el 251 y 500



let almacenNumeros = [];
for (let i = 0; i < 10; i++) {
    let num = Number(prompt(`Ingresa el número entre 1 y 500:`));
    
   while (isNaN(num) || num < 1 || num > 500) {
        num = Number(prompt("¡Error! Ingresa un número válido entre 1 y 500:"));
    } 
    almacenNumeros.push(num);
}

function clasificarPorRangos(lista) {
    let grupo1 = lista.filter(n => n >= 1 && n <= 250);
    let grupo2 = lista.filter(n => n >= 251 && n <= 500);

    return {
        rangoBajo: grupo1,
        rangoAlto: grupo2
    };
}

let resultado = clasificarPorRangos(almacenNumeros);

console.log(`Array Completo: [${almacenNumeros.join(", ")}]
Array de números del 1 al 250: [${resultado.rangoBajo.join(", ")}]
Array de números del 251 al 500: [${resultado.rangoAlto.join(", ")}]
`);