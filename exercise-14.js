// --> DECLARAÇÃO DE VARIÁVEIS

// Valor
const val1 = prompt("Digite um valor:")


// Começo da saída final
console.log("---------------------STATUS---------------------")

// Se o usuário clicou em Cancelar (null)
if (val1 === null) {

    console.log("Operação cancelada.")
}
// Se nada foi digitado
else if (val1 == "") {

    console.log("Nada foi digitado.")
}
// Se não é um número
else if (isNaN(val1)) {

    console.log("Valor inválido.")
}
// Se for um número
else {

    console.log(val1 * 2)
}

console.log("------------------------------------------------")

/* -- TESTE NULL COM == E ===

Como o estritamente igual (===) não faz conversão de tipos, o resultado
pode ser diferente quando comparado o null com valores indefinidos (undefined).

- null == undefined -> resulta em true, pois ambos os valores representam valores
  vazios e há uma regra do JavaScript sobre a igualdade em valor de ambos, mas com
  diferença de tipos.

- null === undefined -> resulta em false, pois, embora ambos sejam valores vazios,
  o null é do tipo object (aponta para um objeto vazio) e undefined é do tipo undefined.

*/