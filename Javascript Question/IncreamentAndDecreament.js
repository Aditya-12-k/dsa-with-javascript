// Post Increment (a++) – Pehle old value use hoti hai, phir increment hota hai.
const prompt = require("prompt-sync")();
let a = Number(prompt("Enter number"))
console.log(`PostIncreament:${a++}`); 
console.log(`PreIncreament:${++a}`); 
console.log(`PostDecreament:${a--}`); 
console.log(`PreDecreament:${--a}`); 
