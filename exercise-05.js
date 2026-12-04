// --> DECLARAÇÃO DE VARIÁVEIS

// Preço da gasolina
const gasolinePrice = Number(prompt("Digite o preco da gasolina (R$):"))

// Distância total
const distance = Number(prompt("Digite a distancia ate o destino (km):"))
// Consumo do carro
const consumption = Number(prompt("Digite o consumo do carro (km/L):"))
// Consumo total da viagem
const consumptionTotal = distance / consumption

// Custo por km percorrido
const costPerKm = gasolinePrice / consumption
// Custo total da viagem
const costTotal = costPerKm * distance

console.log("---------------------STATUS---------------------")
console.log(`Distancia total: ${distance} km.`)
console.log(`Consumo do carro: ${consumption} km/L.`)
console.log(`Consumo total: ${consumptionTotal.toFixed(2)} L.`)
console.log("")
console.log(`Preco da gasolina: R$ ${gasolinePrice.toFixed(2)}.`)
console.log(`Custo por km: R$ ${costPerKm.toFixed(2)}.`)
console.log(`Custo total: R$ ${costTotal.toFixed(2)}.`)
console.log("------------------------------------------------")