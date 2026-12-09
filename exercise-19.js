// --> DECLARAÇÃO DE VARIÁVEIS

// Consumo de energia
const consume = Number(prompt("Digite o consumo de energia (kWh):"))
// Bandeira atual
let flag = prompt("Digite a bandeira atual (verde, amarela, vermelha1 ou vermelha2):")

// Tarifa
let fare = 0


// Começo da saída final
console.log("---------------------STATUS---------------------")

// Se qualquer valor não for válido
if ( consume <= 0 || isNaN(consume) || Number(flag) || flag === null) {

    console.log("Entrada(s) inválida(s)! Tente novamente.")
}
// Se os valores forem válidos
else {

    // Transforma o texto em minúsculo
    flag = flag.toLowerCase()

    // De acordo com a bandeira escolhida
    switch(flag){
        
        // Caso tenha sido a verde
        case "verde":
            // A tarifa é R$ 0,80 por kWh consumido
            fare = consume * 0.8
            break
        
        // Caso tenha sido a amarela
        case "amarela":
            // A tarifa é R$ 0,80 por kWh consumido + R$ 0,02 por kWh consumido
            fare = consume * 0.8 + consume * 0.02
            break

        // Caso tenha sido a vermelha1
        case "vermelha1":
            // A tarifa é R$ 0,80 por kWh consumido + R$ 0,04 por kWh consumido
            fare = consume * 0.8 + consume * 0.04
            break

        // Caso tenha sido a vermelha2
        case "vermelha2":
            // A tarifa é R$ 0,80 por kWh consumido + R$ 0,08 por kWh consumido
            fare = consume * 0.8 + consume * 0.08
            break
        
        // Caso tenha sido nenhuma das opções acima
        default:
            console.log("Bandeira inválida! Tente novamente.")
            break
    }

    // Se houver uma tarifa válida
    if (fare > 0) {
        console.log(`Tarifa total: R$ ${fare.toFixed(2)}.`)
    }
}

console.log("------------------------------------------------")