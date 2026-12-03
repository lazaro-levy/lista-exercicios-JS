// --> DECLARAÇÃO DE VARIÁVEIS
// Preço do etanol
const ethanolPrice = Number(prompt("Digite o preço do etanol (R$):"))
// Preço da gasolina
const gasolinePrice = Number(prompt("Digite o preço da gasolina (R$):"))
// Diferença percentual
const percentDif = ((gasolinePrice - ethanolPrice) / gasolinePrice) * 100

// Começo da saída final
console.log("---------------------STATUS---------------------")

if (ethanolPrice <= gasolinePrice * 0.7){
    console.log("Opção recomendada: Etanol.")
}
else {
    console.log("Opção recomendada: Gasolina.")
}

console.log(`Diferença de percentual: ${percentDif.toFixed(2)}%.`)
console.log("------------------------------------------------")