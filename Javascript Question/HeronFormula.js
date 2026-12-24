const prompt = require("prompt-sync")();

let a = Number(prompt("Enter side A: "));
let b = Number(prompt("Enter side B: "));
let c = Number(prompt("Enter side C: "));

let s = (a+b+c)/2;
console.log(`Semi-pperimeter: ${s}`);
 let area = Math.sqrt(s*(s-a)*(s-b)*(s-c));
console.log(`Area of triangle:${area}`);