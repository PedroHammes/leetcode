let nums = [3,3]
let target = 6
let dif
let sum

for (let x = 0; x < nums.length; x++) {

    console.log(`x: ${x} -> nums[${x}](${nums[x]})`)
    
    for (let y = 0; y < nums.length; y++) {
        if ( x == y ) {
            continue;
        }

        if ( (nums[x] + nums[y]) === target) {
            return console.log(`Encontrado: ${x}, ${y}`)
        }
        console.log(`y: ${y} -> nums[${y}](${nums[x]})`)
    }
}