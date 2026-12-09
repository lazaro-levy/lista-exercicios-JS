// --> DECLARAÇÃO DE VARIÁVEIS

// COTAÇÕES
// Dólar americano para Real
const USD_REAL = 5.69
// Euro para Real
const EUR_REAL = 6.18
// Peso argentino para Real
const ARS_REAL = 0.0035
// Iene japonês para Real
const JPY_REAL = 0.035

// Valor em reais
const valBrazilReais = Number(prompt("Digite o valor em reais (R$):"))
// Código da moeda
const coinCode = prompt("Digite o código da moeda (USD, EUR, ARS ou JPY):")

// Quantidade que a pessoa recebe
let amount = 0


// Começo da saída final
console.log("---------------------STATUS---------------------")

// Se qualquer valor não for válido
if ( valBrazilReais <= 0 || isNaN(valBrazilReais) || Number(coinCode)) {

    console.log("Entrada(s) inválida(s)! Tente novamente.")
}
// Se os valores forem válidos
else {

    console.log(`Valor em reais: R$ ${valBrazilReais.toFixed(2)}.`)

    // De acordo com o código da moeda escolhido
    switch (coinCode) {

        // Caso tenha sido o dólar americano (USD)
        case "USD":
            // Conversão de reais para dólar americano
            amount = valBrazilReais / USD_REAL
            // Cobrança de 2% de taxa
            amount = amount - amount * 0.02
            console.log(`Total recebido: US$ ${amount.toFixed(2)}.`)
            break

        // Caso tenha sido o euro (EUR)
        case "EUR":
            // Conversão de reais para euro
            amount = valBrazilReais / EUR_REAL
            // Cobrança de 2% de taxa
            amount = amount - amount * 0.02
            console.log(`Total recebido: € ${amount.toFixed(2)}.`)
            break

        // Caso tenha sido o peso argentino (ARS)
        case "ARS":
            // Conversão de reais para peso argentino
            amount = valBrazilReais / ARS_REAL
            // Cobrança de 2% de taxa
            amount = amount - amount * 0.02
            console.log(`Total recebido: $ ${amount.toFixed(2)}.`)
            break

        // Caso tenha sido o iene japonês (JPY)
        case "JPY":
            // Conversão de reais para iene japonês
            amount = valBrazilReais / JPY_REAL
            // Cobrança de 2% de taxa
            amount = amount - amount * 0.02
            console.log(`Total recebido: ¥ ${amount.toFixed(2)}.`)
            break

        // Caso tenha sido outro código de moeda
        default:
            console.log("O código da moeda digitado não consta nas opções.")
    }
}

console.log("------------------------------------------------")