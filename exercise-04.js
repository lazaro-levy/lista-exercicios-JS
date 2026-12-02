// --> DECLARAÇÃO DE VARIÁVEIS
// Valor do troco
let change_val = parseInt(prompt("Digite o valor do troco (R$):"))
// Quantidade de notas de 100 para o troco
let change_val_per100 = 0
// Quantidade de notas de 50 para o troco
let change_val_per50 = 0
// Quantidade de notas de 20 para o troco
let change_val_per20 = 0
// Quantidade de notas de 10 para o troco
let change_val_per10 = 0
// Quantidade de notas de 5 para o troco
let change_val_per5 = 0
// Quantidade de notas de 2 para o troco
let change_val_per2 = 0

// Valor do troco restante com a quantidade de notas de 100 incluídas
let change_rest_per100 = 0
// Valor do troco restante com a quantidade de notas de 50 incluídas
let change_rest_per50 = 0
// Valor do troco restante com a quantidade de notas de 20 incluídas
let change_rest_per20 = 0
// Valor do troco restante com a quantidade de notas de 10 incluídas
let change_rest_per10 = 0
// Valor do troco restante com a quantidade de notas de 5 incluídas
let change_rest_per5 = 0
// Valor do troco restante com a quantidade de notas de 2 incluídas
let change_rest_per2 = 0

change_val_per100 = Math.floor(change_val / 100)

if (change_val % 2 === 1) {

    change_rest_per100 = change_val % 100
    change_val_per50 = Math.floor(change_rest_per100 / 50)

    if (change_rest_per100 % 2 === 1) {

        
        change_rest_per50 = change_rest_per100 % 50
        change_val_per20 = Math.floor(change_rest_per50 / 20)

        if (change_rest_per50 % 2 === 1) {

            change_rest_per20 = change_rest_per50 % 20
            change_val_per10 = Math.floor(change_rest_per20 / 10)

            if (change_rest_per20 % 2 === 1) {

                
                change_rest_per10 = change_rest_per20 % 10
                change_val_per5 = Math.floor(change_rest_per10 / 5)

                if (change_rest_per10 % 2 === 1) {

                    
                    change_rest_per5 = change_rest_per10 % 5
                    change_val_per2 = Math.floor(change_rest_per5 / 2)

                    if (change_rest_per5 % 2 === 1) {

                        change_rest_per2 = change_rest_per5 % 2
                        change_val_per1 = change_rest_per2

                    }
                }
            }
        }
    }
}

// Comando de saída final
console.log("---------------------STATUS---------------------")
console.log(`Quantidade de notas de R$ 100,00: ${change_val_per100}.`)
console.log(`Quantidade de notas de R$ 50,00: ${change_val_per50}.`)
console.log(`Quantidade de notas de R$ 20,00: ${change_val_per20}.`)
console.log(`Quantidade de notas de R$ 10,00: ${change_val_per10}.`)
console.log(`Quantidade de notas de R$ 5,00: ${change_val_per5}.`)
console.log(`Quantidade de notas de R$ 2,00: ${change_val_per2}.`)
console.log(`Quantidade de notas de R$ 1,00: ${change_val_per1}.`)
console.log("------------------------------------------------")
