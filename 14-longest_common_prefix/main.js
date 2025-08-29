const strs = ["flower","flow","flight"]
let prefix = ""

function longestCommonPrefix(strs) {
    let prefix = ""

    //1° ordenar do menor ao maior
    const ordered = strs.sort((a, b) => a.length - b.length)
    console.log(ordered)

    //2° percorre as colunas da matriz
    //  (considerando o tamanho da menor palavra como limite da matriz)
    for (let c = 0; c < strs[0].length; c++) {
        
        //3° percorre as linhas da matriz (letra de cada palavra)
        for (let l = 0; l < strs.length; l++) {
            
            if ( l+1 <= strs.length || strs[l][c] === strs[l+1][c]) {
                prefix += strs[l][c]
            }
            
        }
        
    }

    console.log(prefix)

}

longestCommonPrefix(strs)