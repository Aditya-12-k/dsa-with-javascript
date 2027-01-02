// // 1) program sum and average
// const prompt = require("prompt-sync")();
// let n = Number(prompt("enter number"));
// let arr = []
// let sum = 0;
// let average
// for(let i=0; i<n; i++){
//     let value = Number(prompt("enter element"));
//     arr.push(value);
//     sum = sum + arr[i];


// }
//  average = sum/arr.length;
// console.log(sum);
// console.log(arr);
// console.log(average); 



// const prompt = require("prompt-sync")()
// let n = Number(prompt("enter number"));
// let arr = [];
// for(let i=0; i<n; i++){
//     let arrInput = Number(prompt("enter array element:"))
//     arr.push(arrInput);
// }
//     for(let j=0; j<arr.length;j++){
//         console.log(arr[j])
//     }
    



// largest element 

// const prompt = require("prompt-sync")();
// let n = Number(prompt("enter array size"));
// let arr = [];

// for(let i=0; i<n; i++){
//     let arrayInput = Number(prompt("Enter element"));
//     arr.push(arrayInput);
// }
// let max = arr[0];
// for(let i=1; i<arr.length; i++ ){
//     if(arr[i]>max){
//         max = arr[i];
//     }
// }
// console.log(max);




//find secondLargest element
// const prompt = require("prompt-sync")();
// let n = Number(prompt("enter array size"));
// let arr = [];
// // input taking for array
// for(let i=0; i<n; i++){
//     let arrayInput = Number(prompt("enter element"));
//     arr.push(arrayInput)
// }
// //second largest logic
// let largest = -Infinity;
// let secondLargest = -Infinity;
// for(let i=0; i<arr.length; i++){
//     if(arr[i]>largest){
//         secondLargest = largest;
//         largest = arr[i];
//     }else if(arr[i]>secondLargest && arr[i] !== largest){
//         secondLargest = arr[i]
//     }
// }
// console.log(`largest element:${largest}`)
// console.log(`second largest:${secondLargest}`)




// check array is sorted or not
// const prompt = require("prompt-sync")();

// let n = Number(prompt("Enter array size"));
// let arr = [];
// let isSorted = true;
// for(let i = 0; i < n; i++){
//     let value = Number(prompt("Enter element"));
//     arr.push(value);
// }
// for(let i=0 ;i<arr.length-1; i++){
//     if(arr[i]>arr[i+1]){
//         isSorted = false;
//     }
// }
// if(isSorted===true){
//     console.log("Array is sorted")
// }else{
//     console.log("Array is not sorted")
// }

