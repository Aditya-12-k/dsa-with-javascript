const prompt = require("prompt-sync")();

let p = Number(prompt("Enter Principal amount"));
let  r = Number(prompt("enter rate"));
let t = Number(prompt("Enter a time"));

let amount = p * (Math.pow((1+r/100),t));
let CI = amount - p ;
console.log(`The Compound Interest is:${CI}`);