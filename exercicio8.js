const numeros = [5, 80, 2, 10, 3];

let maior = produtos[0];

for (let i = 1; i < produtos.length; i++) {
    if (produtos[i] > maior) {
        maior = produtos[i]
    }
}

console.log("maior número:", maior)