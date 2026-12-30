// prime number

// const prompt = require("prompt-sync")();
// let n = Number(prompt("Enter number"));
// let isPrime = true;
// for(let i=2; i<n; i++){
//     if(n%i==0){
//         isPrime = false
//     }
// }
// if(n<=1){
//     isPrime = false
// }
// console.log(isPrime)






//factor of number
// const prompt = require("prompt-sync")();
// let n = Number(prompt("enter number"));
// for(let i=1; i<=n; i++){
//     if(n%i==0){
//         console.log(i);
//     }
// }



//count factor
// const prompt = require("prompt-sync")();
// let n = Number(prompt("enter number"));
// let count = 0;
// for(let i=1; i<=n; i++){
//     if(n%i===0){
//         count ++;
//     }
// }

// console.log(count);




//sum of factors
// const prompt = require("prompt-sync")();
// let n = Number(prompt("enter number"));
// let sum = 0;
// let count = 0;
// for(let i=1; i<=n; i++){
//     if(n%i===0){
//         sum = sum + i;
//     }
// }
// console.log(sum);



// // Perfect number
// const prompt = require("prompt-sync")();
// let number = Number(prompt("enter number"));
// let sum = 0;
// for(let i=1; i<number; i++){
//     if(number%i===0){
//         sum = sum + i;
//     }
// }
// if(sum===number){
//     console.log("Perfect number")
// }else{
//     console.log("not a perfect number");
// }




// strong number
// const prompt = require("prompt-sync")();
// let lastdigit = 0;
// let n = Number(prompt("Enter number"));
// let temp = n;
// let fact = 1;
// let sum = 0;
// while(n>0){
//     lastdigit = n%10;
//     n = Math.floor(n/10);
//     for(let i=lastdigit; i>0; i--){
//     fact = fact * i;
    
//     }
    
//     sum += fact;
//     fact =1;




// }
//     if(sum===temp){
//         console.log("Strong Number");
//         console.log(sum,temp);
//     }else{
//         console.log("Strong Number nhi hai")
//     }
    


// //Automorphic number
// const prompt = require("prompt-sync")();
// let n = Number(prompt("Enter a number"));
// let temp  = n;
// let square = Math.pow(n,2)
// let count = 0;
// let tempSquare = square;
// while(n>0){
//     let lastDigit = n % 10;
//     n = Math.floor(n /10);
//     count++;
// }
// let divisor = 10 ** count;
// let automorphic = tempSquare % divisor;
// if(automorphic === temp){
//     console.log("Automorphic number");
//     console.log(automorphic)
// };




// //Neon number
// const prompt = require("prompt-sync")();
// let n = Number(prompt("Enter number"));
// let orignalNumber = n;
// let sqaure = Math.pow(n,2);
// let sum = 0;
// while(sqaure>0){
//     let digit = (sqaure%10);
//     sqaure = Math.floor(sqaure/10);
//     sum = sum + digit;
// }
// if(sum===orignalNumber){
//     console.log("Neon Number")
    
// }else{
//     console.log("Neon number nhi hai");
    
// }




// //spy number
// const prompt = require("prompt-sync")();
// let n = Number(prompt("Enter number"));
// let orignalnumber = n;
// let sum = 0;
// let mul = 1;
// while(n>0){
//     let lastDigit = n%10;
//     n = Math.floor(n/10);
//     sum = sum + lastDigit;
//     mul = mul * lastDigit;
// }
// if(mul === sum){

//     console.log("spy number");
//     console.log(sum);
//     console.log(mul);

// }else{
//     console.log("Not a spy number");
// }




// // harshad Number
// const prompt = require("prompt-sync")();
// let n = Number(prompt("Enter number"));
// let orignal = n;
// let sum = 0;
// while(n>0){
//     let digit = n%10;
//     n = Math.floor(n/10);
//     sum = sum + digit;
// }
// if(orignal%sum==0){
//     console.log("harshad Number");
//     console.log(sum,orignal);
// }else{
//     console.log("Not harshad number")
// }


// const prompt = require("prompt-sync")();
// let n;
// do{ 
//  n = Number(prompt("enter number"));  
// if(n==1){
//         console.log("Hello");
// }
    
// } while(n==1);

// const prompt = require("prompt-sync")();
// let a,b;
// let result;
// let operation;
// do{
//      operation = prompt("Enter operation (+, -, *, /, Exit):");
//     switch (operation){
//         case "+":{
        
//         a = Number(prompt("enter first number"));
//         b = Number(prompt("enter second Number"));
//         result = a+b;
//         console.log(`the opration performed + and the result is :${result}`)
//         }
//         break;
       
//         case "-":{

//         a = Number(prompt("enter first number"));
//         b = Number(prompt("enter second Number"));
//         result = a-b;
//         console.log(`the opration performed - and the result is :${result}`)
//         }break;

//         case "*":{
        
//         a = Number(prompt("enter first number"));
//         b = Number(prompt("enter second Number"));
//         result = a*b;
//         console.log(`the opration performed * and the result is :${result}`)
//         }
//         break;
//         case "/":{
           
//         a = Number(prompt("enter first number"));
//         b = Number(prompt("enter second Number"));
//         result = a/b;
//         console.log(`the opration performed / and the result is :${result}`)
//         }
//         break;
//         case "Exit":{
//             break;
//         }
//         default:{
//             console.log("Invalid operation");
//         }
//     }


// }while(operation != "Exit");



// proint weekly using switch
// const prompt = require("prompt-sync")();
// let n = Number(prompt("enter a number"));
// switch(n){
//     case 1:{
//         console.log("Monday")
//         break;
//     }
//     case 2:{
//         console.log("Tuesday")
//         break;
//     }
//     case 3:{
//         console.log("Wednesday")
//         break;
//     }
//     case 4:{
//         console.log("Thursday")
//         break;
//     }
//     case 5:{
//         console.log("Friday")
//         break;
//     }
//     case 6:{
//         console.log("Saturday")
//         break;
//     }
//     case 7:{
//         console.log("Sunday")
//         break;
//     }
//     default:{
//         console.log("invalid days")
//     }
// }



// const prompt = require("prompt-sync")();
// let alphabet = prompt("enter a alphabet");
// switch(alphabet){
//     case "a":{
//         console.log("Vowel");
//         break;
//     }
//      case "e":{
//         console.log("Vowel");
//         break;
//     }
//      case "i":{
//         console.log("Vowel");
//         break;
//     }
//      case "o":{
//         console.log("Vowel");
//         break;
//     }
//      case "u":{
//         console.log("Vowel");
//         break;
//     }
//     default:{
//         console.log("Consonant")
//     }
// }





// //guess game
// const prompt = require("prompt-sync")();
// let secretNumber = 7;
// let guess;
// while(guess !== secretNumber){
// guess = Number(prompt("Guess the number"));
// if(guess === secretNumber){
//     console.log("You win");
// }else{
//     console.log("Try again");
// }
// }



