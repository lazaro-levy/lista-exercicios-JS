// --> DECLARAÇÃO DE VARIÁVES
7
// Altura
const n = Number(prompt("Digite a altura da escada:"))
// Bloco
let hashtag = "#"


// Se a entrada não for válida
if ( n <= 0 || !Number.isInteger(n)) {

    console.log("Entrada inválida! Tente novamente.")
}
// Se a entrada for válida7
else {

    for (let i = 0; i <= n; i++) {
        
        hashtag = hashtag.padStart(i, "#")
        console.log(hashtag)
    }
}