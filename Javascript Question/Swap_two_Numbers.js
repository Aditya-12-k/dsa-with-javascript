const prompt = require("prompt-sync")();

let first = Number(prompt("Enter first number:"))
let Second = Number(prompt("Enter Second number:"))

console.log(`Before Swap:`)
console.log(`a = ${first}`);
console.log(`b = ${Second}`);

let temp = first;
first = Second;
Second = temp;
console.log(`After Swap:`);
console.log(`a = ${first}`);
console.log(`b = ${Second}`);