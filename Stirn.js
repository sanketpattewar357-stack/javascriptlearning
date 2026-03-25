// let gender  = 'M';
// let age = 18;

// if ((gender == 'M') && (age == 18))
// {
//     console.log("Boy teenager");
// }
// else{
//     console.log("noteenager");
// }

// let isvalid = 5<7
// console.log(isvalid);
// console.log(typeof isvalid);
// console.log(!isvalid);

//case: 2
// let gender  = 'F';
// let age = 19;

// if ((gender == 'M') || (age == 18))
// {
//     console.log("Boy teenager");
// }
// else{
//     console.log("noteenager");
// }

//case 3 : negation operator !

let gender  = 'F';
let age = 19;

if ((gender == 'M') || !(age == 18))
{
    console.log("Boy teenager");
}
else{
    console.log("noteenager");
}

//equality

// ==  : equality operator  (loose equality)  : it does type coercion   
// === : strict equality operator : it does not do type coercion
// = : assignment operator
// != : not equal operator (loose inequality) : it does type coercion
// !== : strict not equal operator : it does not do type coercion
// !=== : strict not equal operator : it does not do type coercion

// console.log(5 == '5') // true
// console.log(5 === '5') // false
// console.log(5 != '5') // false
// console.log(5 !== '5') // true

let firstname = 'sanket'
let lastname = 'pattewar'
let schedule = 'full stack development \n\
in citigroup pune \n\
fromlast 3 years '
console.log(firstname +' '+ lastname + ' is doing ' + schedule)
console.log('my name is '+firstname +' '+ lastname + ' and i am doing ' + schedule)
console.log(`my name is ${firstname} ${lastname} and i am doing ${schedule}`) // template literal  backticks `` and ${} for variable interpolation