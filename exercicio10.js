function somar3Num (a, b, c) {
    return a + b + c
}

function calcularMedia(n1, n2, n3) {
    return somar3Num(n1, n2, n3) / 3;
}

const media = calcularMedia(9, 6, 7)

console.log("sua média é", media)