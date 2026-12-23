const prompt = require("prompt-sync")();

let a = Number(prompt("Enter Length"));
let b = Number(prompt("Enter breadth"));

let area = a*b;
// const r = Number(2)
let perimeter = 2 * (a+b);
console.log(`Area of Rectangle: ${area}`);
console.log(`Perimeter of Rectangle: ${perimeter}`);

