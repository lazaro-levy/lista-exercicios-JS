// --> DECLARAÇÃO DE VARIÁVEIS

// Hora atual
const hour = parseInt(prompt("Digite a hora atual (sem minutos e segundos):"))
// Minuto atual
const minute = parseInt(prompt("Digite o minuto atual (sem segundos):"))
// Hora formatada
let formattedHour = 0
// Minuto formatado
let formattedMinute = 0

// Começo da saída final
console.log("---------------------STATUS---------------------")

// Se a hora estiver fora do intervalo de 0 a 23 ou o minuto estiver fora do intervalo de 0 a 59
if (isNaN(hour) || isNaN(minute) || hour > 23 || hour < 0 || minute > 59 || minute < 0) {
    console.log("Horario: invalido.")
}
// Se a hora for válida
else{
    // Formatação da hora em dois dígitos, se não houver dois acrescenta-se um 0 à esquerda
    formattedHour = String(hour).padStart(2, "0")
    // Formatação do minuto em dois dígitos, se não houver dois acrescenta-se um 0 à esquerda
    formattedMinute = String(minute).padStart(2, "0")

    console.log(`Horario: ${formattedHour}:${formattedMinute}.`)

    // Se a hora estiver entre 0h até 5h, indepedente dos minutos
    if (hour < 6 ) {
        console.log("Boa madrugada!")
    }
    // Se a hora estiver entre 6h até 11h, indepedente dos minutos
    else if (hour < 12){
        console.log("Bom dia!")
    }
    // Se a hora estiver entre 12h até 17h, indepedente dos minutos
    else if (hour < 18){
        console.log("Boa tarde!")
    }
    // Se a hora estiver entre 18h até 23h, indepedente dos minutos
    else {
        console.log("Boa noite!")
    }
}
console.log("------------------------------------------------")