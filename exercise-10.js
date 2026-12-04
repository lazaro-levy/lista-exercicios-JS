// --> DECLARAÇÃO DE VARIÁVEIS

// Salário
const salary = Number(prompt("Digite o valor do salário:"))
// Parcela do empréstimo
const loanInstallment = Number(prompt("Digite o valor da parcela do empréstimo:"))
// Valor máximo permitido para a parcela
let loanInstallmentMax = 0

// Começo da saída final
console.log("---------------------STATUS---------------------")

// Se qualquer valor não for um número ou não for igual ou menor a zero
if (isNaN(salary) || isNaN(loanInstallment) || salary <= 0 || loanInstallment <= 0) {

    console.log(`Entrada(s) inválida(s)! Tente novamente.`)
}
else {

    console.log(`Salário: ${salary.toFixed(2)}.`)
    console.log(`Parcela: ${loanInstallment.toFixed(2)}.`)

    // Se o valor da parcela for até 30% do salário
    if (loanInstallment <= salary * 0.3) {
        console.log("Resultado: Aprovado.")
    }
    // Se o valor da parcela for maior que 30% do salário
    else {

        // O valor máximo permitido para a parcela tem que ser até 30% do salário
        loanInstallmentMax = salary * 0.3
        console.log("Resultado: Negado.")
        console.log(`Valor máximo permitido para a parcela: ${loanInstallmentMax.toFixed(2)}.`)
    }
}

console.log("------------------------------------------------")