// --> DECLARAÇÃO DE VARIÁVES

// Hora
let hour = 8
// Minutos
let minute = 0


/*
- CONTADOR DOS MINUTOS ATÉ 17 -> 08:00-45, 09:00-45, 10:00-45, 11:00-45 e 12:00
*/

// Para o contador dos minutos menor que 18, acrescente 1
for (let i = 1; i < 18; i++) {

    // Se forem 60 minutos
    if (minute === 60) {

        // A hora vira
        hour = hour + 1
        // Os minutos viram 0 para a impressão no console
        minute = 0
    }

    console.log(`${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`)

    // Adiciona-se 15 minutos
    minute = minute + 15

}