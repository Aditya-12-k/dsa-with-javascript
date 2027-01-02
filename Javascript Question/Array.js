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



// Array reverse karo with the help of extra array
// const prompt = require("prompt-sync")();
// let arr = [];
// let rev = [];
// let n = Number(prompt("enter size of array"));
// for(let i=0; i<n;i++){
//     let inputArray = Number(prompt("enter array element"));
//     arr.push(inputArray);
// }

// for(let i=arr.length-1; i>=0; i--){
//     rev.push(arr[i]);
// }
// for(let i=0; i<arr.length; i++){
//     console.log(arr[i]);
// }
// for(let i=0; i<rev.length; i++){
//     console.log(`the reverse array is ${rev[i]}`);
// }




// //array rotate by 1 position
// const prompt = require("prompt-sync")();
// let n = Number(prompt("Enter element size"));
// let arr = [];
// let temp;
// for(let i=0; i<n; i++){
//     let inputArray = Number(prompt("Enter array element"));
//     arr.push(inputArray);

// }
// temp = arr[0];
// for(let i=0; i<arr.length-1; i++){

//     arr[i] = arr[i+1];
// }
//     arr[arr.length-1] = temp

// for(let i=0; i<arr.length; i++){
//     console.log("rotated by 1 position")
//     console.log(arr[i]);
// }



//array rotate by k poisition
// const prompt = require("prompt-sync")();
// let n = Number(prompt("enter size of element"));
// let arr = [];
// for(let i=0;i<n;i++){
//     let inputArray = Number(prompt("enter element of array:"));
//     arr.push(inputArray);
// }
// let k = Number(prompt("enter k "));
// let temp;
//  k = (k%arr.length);
// for(let i=0; i<k; i++){
//     temp = arr[0];
//     for(let i=0; i<arr.length-1; i++){
//         arr[i] = arr[i+1];
//     }
//     arr[arr.length-1] = temp;
// }
// for(let i=0; i<arr.length;i++){
//     console.log(`the rotation taken for the k:${k} and the element is :${arr[i]}`);
// }