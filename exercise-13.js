// --> DECLARAÇÃO DE VARIÁVEIS

// Nota 1
const grade1 = Number(prompt("Digite a primeira nota:"))
// Nota 2
const grade2 = Number(prompt("Digite a segunda nota:"))
// Frequência
const frequency = Number(prompt("Digite a frequência (%):"))
// Média das notas
let average = 0


// Começo da saída final
console.log("---------------------STATUS---------------------")

// Se qualquer valor não for válido
if (grade1 < 0 || grade2 < 0 || grade1 > 10 || grade2 > 10 || frequency < 0 || frequency > 100 || isNaN(grade1) || isNaN(grade2) || isNaN(frequency)) {
    
    console.log(`Entrada(s) inválida(s)! Tente novamente.`)
}
// Se ambos os valores são válidos
else {

    console.log(`Frequência: ${frequency.toFixed(2)}%.`)
    console.log(`Nota 1: ${grade1.toFixed(1)}.`)
    console.log(`Nota 2: ${grade2.toFixed(1)}.`)

    average = (grade1 + grade2) / 2

    // Se a frequência for abaixo de 75%
    if (frequency < 75){

        console.log(`Média: ${average.toFixed(1)}.`)
        console.log("Situação final: REPROVADO.")
        console.log("Motivo: Frequência baixa.")
    }
    else {

        // Se a frequência for acima de 90%
        if (frequency > 90) {

            // Média ganha + 0,5
            average = average + 0.5

            // Se a média passar de 10
            if (average > 10){
                
                // Arredonda a média para 10
                average = 10
            }
        }
            
        console.log(`Média: ${average.toFixed(1)}.`)

        // Se a média for 6 ou mais
        if (average >= 6) {

            console.log("Situação final: APROVADO.")
            console.log("Motivo: Média de notas e frequência suficiente.")
        }
        // Se a média for abaixo de 6
        else {

            console.log("Situação final: REPROVADO.")
            console.log("Motivo: Média de notas baixa.")
        }
    }
}

console.log("------------------------------------------------")