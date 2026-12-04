// --> DECLARAÇÃO DE VARIÁVEIS

// Preço do etanol
const ethanolPrice = Number(prompt("Digite o preco do etanol (R$):"))
// Preço da gasolina
const gasolinePrice = Number(prompt("Digite o preco da gasolina (R$):"))
// Diferença percentual
const percentDif = ((gasolinePrice - ethanolPrice) / gasolinePrice) * 100

// Começo da saída final
console.log("---------------------STATUS---------------------")

// Se o preço do etanol for até 70% do preço da gasolina
if (ethanolPrice <= gasolinePrice * 0.7){
    console.log("Opcao recomendada: Etanol.")
}
// Se o preço do etanol for maior que 70% do preço da gasolina
else {
    console.log("Opcao recomendada: Gasolina.")
}

console.log(`Diferenca de percentual: ${percentDif.toFixed(2)}%.`)
console.log("------------------------------------------------")