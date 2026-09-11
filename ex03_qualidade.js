const entrada   = require(readline-sync)

const peca = entrada.question("Digite o peso da peça : ");

if (peca >95 && velocidade <= 105) {
    console.log("PEÇA REPROVADA!");
} else if (velocidade >105 && velocidade <= 95) {
    console.log("PEÇA REPROVADA!");
} else {
    console.log(`Peso: ${peca} `)
}
