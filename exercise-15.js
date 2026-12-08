// --> DECLARAÇÃO DE VARIÁVEIS

// Final da Placa
const numEndBoard = Number(prompt("Digite o último número da placa:"))
// Número do dia da semana
const numWeekDay = Number(prompt("Digite o dia da semana (1-Domingo a 7-Sábado):"))
// Hora
const hour = Number(prompt("Digite a hora atual (h):"))


// Começo da saída final
console.log("---------------------STATUS---------------------")

// Se não forem valores válidos
if (numEndBoard < 0 || numEndBoard > 9 || numWeekDay < 1 || numWeekDay > 7 || hour < 0 || hour > 23 || !Number.isInteger(numEndBoard) || !Number.isInteger(numWeekDay) || !Number.isInteger(hour)) {

    console.log(`Entrada(s) inválida(s)! Tente novamente.`)
}

// Se forem valores válidos
else {

    // Se o horário for restrito (7h às 10h ou 17h às 20h)
    if (hour >= 7 && hour <= 10 || hour >= 17 && hour <= 20){

        // Para a escolha do número final da placa
        switch (numEndBoard){

            // Se o final da placa for 1 ou 2
            case 1:
            case 2:

                // Para a escolha do dia da semana 
                switch (numWeekDay) {

                    // Se for Segunda-feira
                    case 2:
                        console.log("Horário de circulação proibida.")
                        break

                    // Se não for Segunda-feira
                    default:
                        console.log("Horário de circulação livre.")
                        break
                }
                break
            
            // Se o final da placa for 3 ou 4
            case 3:
            case 4:

                // Para a escolha do dia da semana 
                switch (numWeekDay) {

                    // Se for Terça-feira
                    case 3:
                        console.log("Horário de circulação proibida.")
                        break
                        
                    // Se não for Terça-feira
                    default:
                        console.log("Horário de circulação livre.")
                        break
                }
                break

            // Se o final da placa for 5 ou 6
            case 5:
            case 6:

                // Para a escolha do dia da semana 
                switch (numWeekDay) {

                    // Se for Quarta-feira
                    case 4:
                        console.log("Horário de circulação proibida.")
                        break
                        
                    // Se não for Quarta-feira
                    default:
                        console.log("Horário de circulação livre.")
                        break
                }
                break
            
            // Se o final da placa for 7 ou 8
            case 7:
            case 8:

                // Para a escolha do dia da semana 
                switch (numWeekDay) {

                    // Se for Quinta-feira
                    case 5:
                        console.log("Horário de circulação proibida.")
                        break
                        
                    // Se não for Quinta-feira
                    default:
                        console.log("Horário de circulação livre.")
                        break
                }
                break

            // Se o final da placa for 9 ou 0
            case 9:
            case 0:

                // Para a escolha do dia da semana 
                switch (numWeekDay) {

                    // Se for Sexta-feira
                    case 6:
                        console.log("Horário de circulação proibida.")
                        break
                        
                    // Se não for Sexta-feira
                    default:
                        console.log("Horário de circulação livre.")
                        break
                }
                break
        }
    }
    // Se o horário não for restrito
    else {
        
        console.log("Horário de circulação livre.")
    }
}

console.log("------------------------------------------------")