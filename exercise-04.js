// --> DECLARAÇÃO DE VARIÁVEIS

// Valor do troco
let change_val = parseInt(prompt("Digite o valor do troco (R$):"))

// Quantidade de notas de 100 para o troco
let quant_notes100 = Math.floor(change_val / 100)
// Valor do troco restante com a quantidade de notas de 100 incluídas
let change_rest_per100 = change_val % 100

// Quantidade de notas de 50 para o troco
let quant_notes50 = Math.floor(change_rest_per100 / 50)
// Valor do troco restante com a quantidade de notas de 50 incluídas
let change_rest_per50 = change_rest_per100 % 50

// Quantidade de notas de 20 para o troco
let quant_notes20 = Math.floor(change_rest_per50 / 20)
// Valor do troco restante com a quantidade de notas de 20 incluídas
let change_rest_per20 = change_rest_per50 % 20

// Quantidade de notas de 10 para o troco
let quant_notes10 = Math.floor(change_rest_per20 / 10)
// Valor do troco restante com a quantidade de notas de 10 incluídas
let change_rest_per10 = change_rest_per20 % 10

// Quantidade de notas de 5 para o troco
let quant_notes5 = Math.floor(change_rest_per10 / 5)
// Valor do troco restante com a quantidade de notas de 5 incluídas
let change_rest_per5 = change_rest_per10 % 5

// Quantidade de notas de 2 para o troco
let quant_notes2 = Math.floor(change_rest_per5 / 2)
// Valor do troco restante com a quantidade de notas de 2 incluídas
let change_rest_per2 = change_rest_per5 % 2

// Quantidade de notas de 1 para o troco
let quant_notes1 = change_rest_per2

// Comando de saída final
console.log("---------------------STATUS---------------------")
console.log(`Quantidade de notas de R$ 100,00: ${quant_notes100}.`)
console.log(`Quantidade de notas de R$ 50,00: ${quant_notes50}.`)
console.log(`Quantidade de notas de R$ 20,00: ${quant_notes20}.`)
console.log(`Quantidade de notas de R$ 10,00: ${quant_notes10}.`)
console.log(`Quantidade de notas de R$ 5,00: ${quant_notes5}.`)
console.log(`Quantidade de notas de R$ 2,00: ${quant_notes2}.`)
console.log(`Quantidade de moedas de R$ 1,00: ${quant_notes1}.`)
console.log("------------------------------------------------")