let produto1 = {
    nome: "Caneta",
    preco: 1.50
}

let produtos = [
    produto1,
    {
        nome: "Borracha",
        preco: 10.50
    },
    {
        nome: "Lápis",
        preco: 1.00
    },
]

let maisCaro = produtos[0];

for (let i = 1; i < produtos.length; i++) {
    let produtoAtual = produtos[i]

    if (produtoAtual.preco > maisCaro.preco) {
        maisCaro = produtoAtual
    }
}

console.log(maisCaro.nome)