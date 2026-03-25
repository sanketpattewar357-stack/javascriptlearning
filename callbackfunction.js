function calculate(a,b,c,fn,fn2)
{
    fn2(a,b)
    //fn(a,b,c)
    
}

function sum (a,b)
{
console.log(`The sum of ${a} and ${b} is ${a+b}`)
    return a+b
     // this line will never execute as return statement will exit the function immediately. 
}

// function sum3 (a,b,c)
// {
// console.log(`The sum of ${a} and ${b} and ${c} is ${a+b+c}`)
//     return a+b+c
//      // this line will never execute as return statement will exit the function immediately. 
// }
calculate(2,3,4,sum3,sum)
calculate(2,3,sum)


// in above code sum is call back function as it is getting pased as an argument to calculate function and it is getting called inside calculate function.

//callback function is a function that is passed as an argument to another function and is executed after some operation has been completed. It allows us to reuse code and create more flexible and modular programs.

***repeat from 55 minute to 59 minute of the video.***
//how will you stop execution for 5 seconds in javascript 
// setTimeout(function(){
//     console.log("Hello after 5 seconds")
// },5000)