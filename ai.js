function fn() {
  if (true) {
    var a = 1;
    let b = 2;
  }
  console.log(a); // 1
  console.log(b); // ReferenceError
}

// console.log(x); // undefined (hoisted var)
// var x = 5;

// console.log(y); 
// let y = 5;