// --> DECLARAÇÃO DE VARIÁVEIS

// Quantidade de GB utilizados por mês
const quantGB = Number(prompt("Digite a quantidade de GB utilizados por mês:"))
// Dinheiro poupado
let moneySaving = 0
// Plano A -> R$ 55,00 fixo, até 20 GB
const planA = 55
// Plano B
let planB = 30


// Começo da saída final
console.log("---------------------STATUS---------------------")

// Se a quantidade de GB não for um número ou for menor ou igual a zero
if (isNaN(quantGB) || quantGB <= 0) {

    console.log(`Entrada(s) inválida(s)! Tente novamente.`)
}
// Se for um número válido
else {

    console.log(`Quantidade de GB utilizados: ${quantGB} GB.`)

    // Plano B -> R$ 30,00 com 5 GB, mais R$ 3,00 por GB extra

    // Se a quantidade de GB for maior que 5 GB
    if (quantGB > 5) {
        // Os GB extras são contabilizados
        planB = 30 + (quantGB - 5) * 3
    }

    // Diferença absoluta de dinheiro poupado
    moneySaving = Math.abs(planA - planB)

    // Se a quantidade de GB utilizados for maior que 20 GB
    if(quantGB > 20) {

        console.log("Plano recomendado:\nPlano B -> R$ 30,00 com 5GB, mais R$ 3,00 por GB extra.")
    }
    // Se a quantidade de GB utilizados for até 20 GB
    else {

        // Se o Plano A for mais caro que o Plano B
        if (planA > planB) {

            console.log("Plano recomendado:\nPlano B -> R$ 30,00 com 5GB, mais R$ 3,00 por GB extra.")
        }
        // Se ambos os planos resultarem no mesmo valor
        else if (planA === planB) {

            console.log("Plano recomendado:\nPlano A ou B.")
        }
        // Se o Plano B for mais caro que o Plano A
        else {

            console.log("Plano recomendado:\nPlano A -> R$ 55,00 fixo, até 20 GB.")
        }

        console.log(`Dinheiro economizado: R$ ${moneySaving.toFixed(2)}`)
    }
}

console.log("------------------------------------------------")