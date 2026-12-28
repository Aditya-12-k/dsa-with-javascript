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


// const prompt = require("prompt-sync")();
// let unit = Number(prompt("Enter units of eletricity:"));
// let bill;

// if(unit <=100){
//     bill = unit * 2;

// }else if(unit>100 && unit <=200){
//     reamainigUnit = unit - 100;
//     bill = 200 + (reamainigUnit*3)
// }else if(unit>200){
//     reamainigUnit = unit - 200;
//     bill = 500 + (reamainigUnit*5);
// }
// console.log(bill);


// for(let i=10; i>=1; i--){
//     console.log(i);
// }


// for(let i=2; i<=20; i+=2){
//     if(i%2==0){
//         console.log(i);
//     }
// }

// const prompt = require("prompt-sync")();
// let sum = 0;
// let n = Number(prompt("enter a number"));
// for(let i=1; i<=n; i++){
//     sum += i;
// }
// console.log(sum);



// const prompt = require("prompt-sync")();
// let table = 1
// let n = Number(prompt("enter a table"));
// for(let i=1; i<=10; i++){
//     table = n * i;
//     console.log(`${n} x ${i} = ${table}`)
// }


// const prompt = require("prompt-sync")();
// let fact = 1;
// let n = Number(prompt("Enter a number"));
// for(let i=n; i>=1;i--){
//     fact = fact * i;

// }
//     console.log(fact);



// const prompt = require("prompt-sync")();
// let n = Number(prompt("enter number"));
// let count=0;
// let digit;
// while(n>0){
//     digit = (n % 10)
//     n = Math.floor(n/ 10);
//     count ++;
// }
// console.log(count);


// const prompt = require("prompt-sync")();
// let n = Number(prompt("enter number"));
// let reverse = 0;
// while(n>0){
    
//     digit = (n % 10)
//     n = Math.floor(n/ 10);
//     reverse = (reverse * 10 + digit);
// }
//     console.log(reverse);




// //palindrome 
// const prompt = require("prompt-sync")();
// let n = Number(prompt("enter number"));
// let digit;
// let original = n;
// let reverse = 0;
// while(n>0){
//     digit = n%10;
    

//     n = Math.floor(n/10);
    
    
//     reverse = (reverse*10 + digit)
   
// }
//  if(reverse==original){
//         console.log("Palindrome Number")
//     }else{
//         console.log("not a Palindrom Number");
//     }



// //sum of digit 
// const prompt = require("prompt-sync")();
// let n = Number(prompt("enter number"));
// let sum = 0;
// let digit = 0;
// while(n>0){
//     digit = n%10;
//     n = Math.floor(n/10);
//     sum = sum + digit;

// }
// console.log(sum);



// //multiply
// const prompt = require("prompt-sync")();
// let n = Number(prompt("enter number"));
// let sum = 1;
// let digit = 0;
// while(n>0){
//     digit = n%10;
//     n = Math.floor(n/10);
//     sum = sum * digit;

// }
// console.log(sum);




//ArmStrong
const prompt = require("prompt-sync")();
let count = 0;
let n = Number(prompt("enter a number"));
    let digit=0;
let original = n
let temp = original
while(n>0){
    
    digit = n%10;
    n = Math.floor(n/10);
    count ++;
}
console.log(count);
    let armStrong = 0;

while(temp>0){
    
    digit = temp%10;
    temp = Math.floor(temp/10);

 armStrong = Math.pow(digit,count) + armStrong;


}
console.log(armStrong)
if(original===armStrong){
    console.log("ArmStrong number hai");
}else{
    console.log("armstrong number nhi hai");
}