// ===== VAR: Creates properties on global object =====
console.log("--- VAR creates global properties ---");
var varName = "Hello";
console.log(varName); // "Hello"
console.log(globalThis.varName); // "Hello" (accessible via global object)
console.log(window.varName); // "Hello" (in browsers)

var count = 42;
console.log(globalThis.count); // 42


// ===== LET: Does NOT create global properties =====
console.log("\n--- LET does NOT create global properties ---");
let letName = "World";
console.log(letName); // "World"
console.log(globalThis.letName); // undefined (NOT on global object)
console.log(window.letName); // undefined (in browsers)

let score = 100;
console.log(globalThis.score); // undefined


// ===== CONST: Also does NOT create global properties =====
console.log("\n--- CONST does NOT create global properties ---");
const constName = "JavaScript";
console.log(constName); // "JavaScript"
console.log(globalThis.constName); // undefined


// ===== Why this matters: Redeclaration =====
console.log("\n--- Redeclaration behavior ---");
var x = 1;
var x = 2; // Allowed! Overwrites previous value
console.log(x); // 2

let y = 1;
// let y = 2; // SyntaxError: Identifier 'y' has already been declared
