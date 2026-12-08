// --> DECLARAÇÃO DE VARIÁVEIS

// Urgência do chamado
const urgency = Number(prompt("Digite o nível da urgência do chamado (1 a 3):"))
// Impacto do chamado
const impact = Number(prompt("Digite o nível do impacto do chamado (1 a 3):"))
// Prioridade
let priority = 0


// Começo da saída final
console.log("---------------------STATUS---------------------")

// Se qualquer valor não for válido
if (urgency < 1 || impact < 1 || urgency > 3 || impact > 3 || !Number.isInteger(urgency) || !Number.isInteger(impact)) {
    console.log(`Entrada(s) inválida(s)! Tente novamente.`)
}
// Se ambos os valores são válidos
else {

    console.log(`Urgência: ${urgency}.`)
    console.log(`Impacto: ${impact}.`)

    // Prioridade é a soma dos dois fatores
    priority = urgency + impact

    // Se a urgência for 3 e o impacto for 3
    if (priority === 6) {
        
        console.log("Prioridade: P1 Crítico.")
    }
    // Se a prioridade for 5
    else if (priority === 5) {

        console.log("Prioridade: P2 Alto.")
    }
    // Se a prioridade for 3 ou 4
    else if(priority === 3 || priority === 4) {

        console.log("Prioridade: P3 Médio.")
    }
    // Se a prioridade for abaixo de 3
    else {

        console.log("Prioridade: P4 Baixo.")
    }
}

console.log("------------------------------------------------")