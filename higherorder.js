//in javascript you can pass function as a argument to another function .
//you can return a function from another function in javascript.  


//higher order function is a function that takes another function as an argument or returns a function as a result. 

function calculator(a,b,fn1)
{
return fn1(a,b);
}

const sum = function(a,b)
{
    return a+b
}

const result = calculator(2,3, sum); // here we are passing sum function as an argument to calculator function.
console.log('Result:', result);

// here we are passing anonymous function as an argument to calculator function.

function minus(a,b)
{
    return a-b
}
function multiply(a,b)
{
    returna*b
}
function divide(a,b)
{
    return a/b
}

//Hoisting in javascript is a behavior in which variable and function declarations are moved to the top of their containing scope during the compilation phase. This means that you can use variables and functions before they are declared in the code.

// function hoisting    

function outputnames()
{
return function sum1 (a,b)
{
    let c= a+b;
   // console.log(`The sum of ${a} and ${b} is ${c}`)
   // console.log(`sum result is: ${c}`)

}
}

const result1 = outputnames() // here we are calling outputnames function and it will return sum1 function and we are storing that in result1 variable.;
console.log(result1)
// console.log(`output is : ${result1}`)


//function store it like variable 
//function pass as an argument 
//function return as a function

//assign a function to a variable .
1) Function declaration 
2)function expression => anonymous function 
3)arrow function 

consum that variable - call the function using that variable .Fnction

//pass afunction as a n argument to another function 
1) Fnction declaration 
2)function expression => anonymous function 
3)arrow function 

consum that variable - 

//return a function from another function
1) Fnction declaration 
2)function expression => anonymous function 
3)arrow function

what is first class function + higher order function

//first class function is a function that can be treated as a first class citizen in the programming language.
// It means that the function can be assigned to a variable, passed as an argument to another function, 
// and returned as a value from another function.


//AI/ML Testing & Data Quality,
// Cybersecurity / QA in Security Testing

