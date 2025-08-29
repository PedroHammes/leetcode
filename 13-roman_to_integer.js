const romans = {
    I: 1,
    V: 5,
    X: 10,
    L: 50,
    C: 100,
    D: 500,
    M: 1000
}
let integers = []

function romanToInteger(roman) {
    const roman_arr = Array.from(roman)
    console.log(roman_arr)

    for (let i = 0; i < roman_arr.length; i++) {
        integers.push(romans[`${roman_arr[i]}`])
    }

    console.log(integers)

    console.log(sumInteger(integers))
}

function sumInteger(integers) {
    let sum = 0
    for (let i = 0; i < integers.length; i++) {
        
        if (integers[i] >= integers[i+1] || i+1 >= integers.length) {
            // Soma o número atual ao total
            //  SE: o número atual for menor que o seguinte
            //  OU SE: o próximo número não existir
            sum += integers[i]

        } else {
            sum += integers[i+1] - integers[i]
            i++
        }

        console.log(`sum = ${sum}`)
    }

    return sum
}

romanToInteger('MCMXCIV')