// --> DECLARAÇÃO DE VARIÁVEIS

// Valor da compra
const purchaseVal = Number(prompt("Digite o valor da compra (R$):"))
// Peso da compra
const purchaseWeight = Number(prompt("Digite o peso da compra (kg):"))
// Frete da compra
let purchaseFreight = 0
// Valor total da compra
let purchaseValTotal = 0

// Começo da saída final
console.log("---------------------STATUS---------------------")
console.log(`Subtotal da compra: R$ ${purchaseVal.toFixed(2)}.`)
console.log(`Peso da compra: ${purchaseWeight.toFixed(2)} kg.`)

// Se o valor da compra for até R$ 250,00 -> o frete é cobrado
if (purchaseVal <= 250){

    // Se o peso da compra for até 1 kg
    if (purchaseWeight <= 1){
        purchaseFreight = 15
    }
    // Se o peso da compra for até 5 kg
    else if (purchaseWeight <= 5) {
        purchaseFreight = 25
    }
    // Se o peso da compra for acima de 5 kg
    else {
        purchaseFreight = 25 + 4 * (purchaseWeight - 5)
    }
    
    console.log(`Frete: R$ ${purchaseFreight.toFixed(2)}.`)
}
// Se o valor da compra for maior que R$ 250,00 -> o frete é grátis
else {
    console.log("Frete: Gratis.")
}

// O valor total da compra é o valor da compra digitado junto com o valor do frete
purchaseValTotal = purchaseVal + purchaseFreight

console.log(`Total da compra: R$ ${purchaseValTotal.toFixed(2)}.`)
console.log("------------------------------------------------")