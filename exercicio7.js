let produtos = [1,2,3,4,5]

let soma = 0

// numeros.push(6)
produtos.pop()

console.log("length", produtos.length)

for (let i = 0; i < produtos.length; i++) {
    soma += produtos[i];
}

console.log("a soma é", soma)

console.log(produtos)