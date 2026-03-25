// different type of functions 


// arrow function 
// callback functions 
// normal function
// anonymous functions
// constructor function
// higher order function

//function provides a capability to reuse the code.






// immediately invoked function expression (IIFE)
// generator functions
// async functions 
//no need to specift return type in javascript functions, it will automatically return undefined if there is no return statement in the function body.

//function declaration

// can be done in 2 ways 

// function declaration 
// functions expression
function sum(a,b)
{
    let c= a+b;
    //console.log(c)
    //console.log(`The sum of ${a} and ${b} is ${c}`)
    return c;
}   

// //function calling 
// // const addresult = 
// const addresult = sum7(1,2)  = //here we are coolecting the return value of sum function in addresult variable
// //console.log(addresult)
// console.log(`sum result is ${addresult}`)


// function 
// function declaration 
// function expression
// =============================
// Function declaration 
// function sum (a,b)
// {
// body
// }
// sum(2,3)
// ==============================
// function expression 
// 1) Anonymous function + this can be done with or without return and with and without parameter.


const sum4 = function(e,f)
{
   let g= e+f;
   console.log(`The sum of ${e} and ${f} is ${g}`)
}   
sum4(2,3);


//2)Arrow function 

const sum10=(a,b) =>{
    let c= a+b
    console.log(`The sum of ${a} and ${b} is ${c}`)
}

sum10(2,3)

let multiply = (a,b) => a*b // here we are using implicit return, so we don't need to use return keyword and also we don't need to use curly braces
console.log(multiply(2,3))  