const sum4 = function(e,f)
{
   let g= e+f;
   console.log(`The sum of ${e} and ${f} is ${g}`)
}   
sum4(2,3);


const checkfunction = () => console.log('sanket')
checkfunction()  
console.log(checkfunction) // here we are printing the function definition of checkfunction, not calling it, so it will print the function definition
console.log(typeof checkfunction)


const age = function(year)
{
   let realage = 2024-year
   return realage;
}

const age1 = (year) =>
{
   let realage = 2024-year
   return realage;         

}

const age2 = (year) => 2024-year // here we are using implicit return, so we don't need to use return keyword and also we don't need to use curly braces
console.log(age(1990))
console.log(age1(1990))
console.log(age2(1990))