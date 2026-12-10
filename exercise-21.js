// --> DECLARAÇÃO DE VARIÁVES

// Altura
const n = Number(prompt("Digite a altura da escada:"))
// Bloco
let hashtag = ""
// Espaço do bloco
let space = ""


// Se a entrada não for válida
if (n <= 0 || !Number.isInteger(n)) {

    console.log("Entrada inválida! Tente novamente.")
}
// Se a entrada for válida
else {

    // Para o contador do bloco chegar até a altura da escada, incremente 1
    for (let i = 1; i <= n; i++) {

        // Espaço do bloco fica vazio para não acumular com o valor da repetição anterior
        space = ""

        // Para o contador do espaço chegar até a largura restante da linha do console
        // afim de que o bloco fique alinhado com as linhas abaixo, decremente 1
        for (let j = n - 1; j >= i; j--) {

            // Espaço do bloco aumenta 1 espaço até atingir a largura restante da linha
            space += " "
        }

        // Bloco recebe o tamanho total de cada nível da escada a cada repetição
        hashtag = hashtag.padStart(i, "#")
        console.log(space + hashtag)

    }
}