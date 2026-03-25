let array1 = [1,'sanket', true, null, undefined, [1,2,3], {name:'sanket', age: 25}]

let subjects = ['english','marathi','hindi','maths','science']
let names = ['sanket',1,true,undefined,null, [1,2,3], {name:'sanket', age: 25},subjects]

names[10] = 'new value' // add new value at index 10
names[1] = 'new value2' // update value at index 1
//console.log(names)
console.log(names[0]) // sanket
console.log(names[1]) // 1
console.log(names[8]) // ['english','marathi','hindi','maths','science']
console.log(names[7][2]) // 3
console.log(names.length)
