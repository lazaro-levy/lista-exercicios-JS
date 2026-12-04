// --> DECLARAÇÃO DE VARIÁVEIS

// Dia da semana
const weekDay = Number(prompt("Digite o dia da semana (0-6):"))
// Idade
const age = Number(prompt("Digite a idade:"))
// Verificação para condição de estudante
const student = confirm("Escolha OK se é estudante:")

// Todos os dias da semana
const week = [
    "Domingo",
    "Segunda-feira",
    "Terça-feira",
    "Quarta-feira",
    "Quinta-feira",
    "Sexta-feira",
    "Sábado"
]
// Valor do ingresso
let ticket = 40


// Começo da saída final
console.log("---------------------STATUS---------------------")

// Se não for um dia da semana ou idade válida
if (weekDay < 0 || weekDay > 6 || age < 0 || !Number.isInteger(age) || !Number.isInteger(weekDay)) {

    console.log(`Entrada(s) inválida(s)! Tente novamente.`)
}
// Se for um dia da semana e idade válida
else {

    console.log(`Subtotal: ${ticket.toFixed(2)}.`)
    console.log(`Dia da semana: ${week[weekDay]}.`)
    console.log(`Idade: ${age}.`)

    // Se o dia da semana for terça
    if (weekDay === 2) {

        ticket = ticket / 2
        console.log(`Condição: Promoção de Terça-feira.`)
        console.log(`Desconto: 50%.`)
    }
    // Se o dia da semana não for terça
    else {

        // Se a pessoa tiver menos de 12 anos ou 60 anos ou mais
        if (age < 12 || age >= 60) {

            ticket = ticket / 2
            console.log(`Condição: Promoção por idade.`)
            console.log(`Desconto: 50%.`)
        }
        // Se a pessoa for estudante
        else if (student === true) {

            ticket = ticket / 2
            console.log(`Condição: Promoção para estudantes.`)
            console.log(`Desconto: 50%.`)
        }
        // Se a pessoa não tiver alguma condição específica
        else {

            console.log(`Condição: Sem promoção.`)
            console.log(`Desconto: 0%.`)
        }
    }

    console.log(`Total: ${ticket.toFixed(2)}.`)
}

console.log("------------------------------------------------")