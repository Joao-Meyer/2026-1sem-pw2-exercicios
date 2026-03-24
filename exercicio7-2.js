let numeros = [1,2,3,4,5]

// let soma = 0

// for (let i = 0; i < numeros.length; i++) {
//     soma += numeros[i];
// }

let resultado = produtos.reduce((soma, elemento) => {
    soma + elemento
}, 0);

console.log("a soma é", resultado)