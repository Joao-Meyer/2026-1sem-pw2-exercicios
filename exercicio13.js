for (let contagem = 1; contagem <= 100; contagem++) {
    if (contagem % 3 === 0 && contagem % 5 === 0) {
        console.log(contagem + "-> BatataQuente")
    } else if (contagem % 3 === 0) {
        console.log(contagem + "-> Batata")
    } else if (contagem % 5 === 0) {
        console.log(contagem + "-> Quente")
    } else {
        console.log(contagem)
    }
}