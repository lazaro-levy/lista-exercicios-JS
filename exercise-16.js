// --> DECLARAÇÃO DE VARIÁVEIS

// Status do HTTP
const httpCode = Number(prompt("Digite o código HTTP:"))


// Começo da saída final
console.log("---------------------STATUS---------------------")

// Se não for um valor válido para código de status
if (!Number.isInteger(httpCode)) {

    console.log("Valor inválido! Tente novamente.")
}
// Se for um valor válido para código de status
else {

    // De acordo com o código digitado, escolha
    switch(httpCode) {

        // Caso o código digitado seja 200
        case 200:
            console.log("200 (OK): Solicitação bem-sucedida.")
            break

        // Caso o código digitado seja 201
        case 201:
            console.log("201 (Created): Solicitação atendida e que resultou\nna criação de um ou mais novos recursos.")
            break

        // Caso o código digitado seja 301
        case 301:
            console.log("301 (Moved Permanently): O recurso de destino possui um novo URI permanente.\n Quaisquer referências futuras devem usar um dos URIs que apontam para ele.")
            break

        // Caso o código digitado seja 400
        case 400:
            console.log("400 (Bad Request): Solicitação não processada por erro do cliente.")
            break
        
        // Caso o código digitado seja 401
        case 401:
            console.log("401 (Unauthorized): Solicitação não processada por falta de credenciais de autenticação válidas.")
            break

        // Caso o código digitado seja 403
        case 403:
            console.log("403 (Forbidden): Solicitação entendida, mas recusada.")
            break

        // Caso o código digitado seja 404
        case 404:
            console.log("404 (Not Found): O recurso de destino não foi encontrado.")
            break

        // Caso o código digitado seja 500
        case 500:
            console.log("500 (Internal Server Error): Solicitação não atendida por uma condição inesperada.")
            break

        // Caso não seja algum dos códigos acima
        default:

            // Se o código estiver na categoria 1xx
            if (httpCode >= 100 && httpCode <= 199) {
                console.log("1xx: Informativo.")
            }
            /// Se o código estiver na categoria 2xx
            else if (httpCode >= 200 && httpCode <= 299) {
                console.log("2xx: Bem-sucedido.")
            }
            // Se o código estiver na categoria 3xx
            else if (httpCode >= 300 && httpCode <= 399) {
                console.log("3xx: Redirecionamento.")
            }
            // Se o código estiver na categoria 4xx
            else if (httpCode >= 400 && httpCode <= 499) {
                console.log("4xx: Erro do cliente.")
            }
            // Se o código estiver na categoria 5xx
            else if (httpCode >= 500 && httpCode <= 599) {
                console.log("5xx: Erro do servidor.")
            }
            // Se não for um dos códigos abrangidos acima
            else {
                console.log("Código de status inválido! Tente novamente.")
            }
            break
    }
}

console.log("------------------------------------------------")