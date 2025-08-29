// Dado um inteiro x, retorne true se x for um palíndromo, e false de outra forma .

function isPalindrome(x) {
    let x_string = String(x)
    console.log(x_string)

    let x_reversed = ""

    for (let i = x_string.length-1; i >= 0; i--) {
        x_reversed += x_string[i]
    }

    console.log(x_reversed)

    if (x_string === x_reversed) {
        console.log('É palíndromo.')
    } else {
        console.log('Não é palíndromo.')
    }

}

isPalindrome(10)