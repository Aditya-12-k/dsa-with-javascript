// const prompt = require("prompt-sync")();

// let a = Number(prompt("Enter First Number"));
// let b = Number(prompt("Enter Second Number"));

// if(a>b){
//     console.log(`The greatest number:${a}`);
// }else if(b>a){
//     console.log(`the greates number:${b}`);
// }else{

//     console.log(`The both number is equal`);
// }



// let user = prompt("Enter gender").toLocaleLowerCase();
// if(user==="male"){
//     console.log(`Hello Sir`);
// }else if(user==="female"){
//     console.log(`Hello Mam`);
// }else{
//     console.log(`Hello Guest`);
// }



// let user = prompt("enter gender:").toLocaleLowerCase();
// if(user === "male"){
//     console.log("Hello Sir")
// }else if(user === "female"){
//     console.log("Hello Maam")
// }else if(user === "other"){
//     console.log("Hello user")
// }else{
//     console.log("Invalid gender input")
// }

// let number =  Number(prompt("enter a number"));
// if(number%2===0){
//     console.log("Even number")
// }else{
//     console.log("Odd number")
// }




// const prompt = require("prompt-sync")();
// let age = Number(prompt("Enter your age"));
// if(age<18){
//     console.log("Not eligible for vote");
//     console.log(`You can vote after:${18 - age}`);
// }else{
//     console.log("eligible to vote");
    
// }


// //switch 
// const prompt = require("prompt-sync")();
// let day = Number(prompt("Enter a number"));
// switch(day){
//     case 1:
//         console.log("Monday");
//         break;
//     case 2:
//         console.log("Tuesday");
//         break;
//     case 3:
//         console.log("Wednesday");
//         break;
//     case 4:
//         console.log("Thursday");
//         break;
//     case 5:
//         console.log("Friday");
//         break;
//     case 6:
//         console.log("saturday");
//         break;
//     case 7:
//         console.log("Sunday");
//         break;
//     default:
//         console.log("Invalid day");
// }




// const prompt = require("prompt-sync")();
// let a = Number(prompt("Enter a first Number"));
// let b = Number(prompt("Enter a second Number"));
// let c = Number(prompt("Enter a third Number"));
// if (a === b && b === c) {
//     console.log("All numbers are equal");
// } else if (a >= b && a >= c) {
//     console.log(a);
// } else if (b >= a && b >= c) {
//     console.log(b);
// } else {
//     console.log(c);
// }


// const prompt = require("prompt-sync")();
// let year = Number(prompt("Enter year"));
// if(year%400===0){
//     console.log("Leap year");
// }else if(year%100===0){
//     console.log("not a leap year");
// }else if(year%4===0){
//     console.log("Leap year");
// }
// else {
//     console.log("Not a Leap Year");
// }




// const prompt = require("prompt-sync")();
// let amount = Number(prompt("enter a amount"));
// if(amount>=3000 && amount <5000){
//     discount = (amount * 10)/100
//     console.log(`Discount: ${discount}`)
//     finalbill = amount - discount;
//     console.log(`The final Bill is ${finalbill}`);
// }else if(amount>=5000){
//     discount = (amount*20)/100;
//     console.log(`Discount: ${discount}`)

//     finalbill = amount - discount;

//     console.log(`The final Bill: ${finalbill}`);
// }else{
//     console.log("No discount");
// }


const prompt = require("prompt-sync")();
let unit = Number(prompt("Enter units of eletricity:"));
let bill;

if(unit <=100){
    bill = unit * 2;

}else if(unit>100 && unit <200){
    reamainigUnit = unit-100;
    bill = unit + (reamainigUnit*3);
}else if(unit>200){
    reamainigUnit = unit - 200;
    bill = unit + (reamainigUnit*5);
}
console.log(bill);