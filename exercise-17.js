// --> DECLARAÇÃO DE VARIÁVEIS

// Letra do status
const statusLetter =  prompt("Digite a letra do status: ")


// Começo da saída final
console.log("---------------------STATUS---------------------")

// Se o valor for um número, tiver dois algarismos ou mais
if (Number(statusLetter) || statusLetter === null || statusLetter.length >= 2) {
    console.log("Entrada inválida! Tente novamente.")
}
// Se o valor for uma string com um algarismo apenas
else {
    switch(statusLetter) {

        // Caso seja a letra P ou A
        case "P":
        case "A":
            // Se for a letra P
            if (statusLetter === "P") {
                console.log("Pedido pendente (P).")
            }
            // Se for a letra A
            else {
                console.log("Pedido aceito (A).")
            }

            console.log("Ainda pode ser cancelado.")
            break

        // Caso seja a letra S
        case "S":
            console.log("Pedido saiu para entrega (S).")
            console.log("Não pode ser cancelado.")
            break

        // Caso seja a letra E
        case "E":
            console.log("Pedido entregue (E).")
            console.log("Não pode ser cancelado.")
            break

        // Caso seja a letra C
        case "C":
            console.log("Pedido cancelado (C).")
            console.log("Não pode ser cancelado.")
            break

        // Caso não seja uma das letras acima
        default:
            console.log("Letra inválida! Tente novamente.")
            break
    }
}

console.log("------------------------------------------------")