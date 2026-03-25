// let i = 0; //initialization
// for (i; i<5; i++)
// //first part is initialization, second part is condition and third part is increment/decrement
// {
//     console.log(i);
// }   


// for (let i=0; i<5; i++)
    
// //first part is initialization, second part is condition and third part is increment/decrement
// {
//     let name = 'sanketpattewar';
//     console.log(name);
// } 



//loop execution cycle 
//1) Intialization block >> 2) Condition check > 3) Loop body execution > 4) Increment/decrement block > 5) Condition check > 
// 6) Loop body execution > 7) Increment/decrement block > 8) Condition check > 9) Loop body execution > 
// 10) Increment/decrement block > 11) Condition check > 12) Loop body execution > 
// 13) Increment/decrement block > 14) Condition check (false) > loop ends   

// 1) Iteration 1 : initialization block>conditional block>loop body 
// 2)iteration 2 incremental blcok>conditional block >loop body
// 3)iteration 6 incremental blcok>conditional block (false) > loop ends   

// 1)classic for loop   =  > for (initialization; condition; increment/decrement) { loop body }
// 2)for of loop  = > for (variable of iterable) { loop body }   
// 3)for in loop  = > for (variable in object) { loop body }
// 4)forEach loop = > array.forEach(function(currentValue, index, array) { loop body })    

//1) classic for loop 
let marks = [1,2,3,4,5]
//console.log(marks[1]);

for (let i=0; i<marks.length; i++)
{
    console.log(marks[i]);
}   

//2) for variabkle of iterable
for (let mark of marks)
{
    console.log(mark);
}
//works directly on values not on index like in classic for loop
for (const mark of [1,2,3,4,5])
{
    mark=mark+10;
    console.log(mark);
}

