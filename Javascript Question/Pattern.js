// // 1) right traingle  
// const prompt = require("prompt-sync")();
// let n = Number(prompt("enter a number"));
// for(let i=1; i<=n; i++){
//     for(let j=1; j<=i; j++){
//         process.stdout.write("*");
//     }
//     console.log();
// }




// 2) right traigle number pattern

// const prompt = require("prompt-sync")();
// let n = Number(prompt("enter a number"));
// for(let i=1; i<=n; i++){
//     for(let j=1; j<=i; j++){
//         process.stdout.write(String(j));
//     }
//     console.log();
// }



//3)Right Triangle Alphabet
// const prompt = require("prompt-sync")();
// let n = Number(prompt("enter number"));
// for(let i=1; i<=n; i++){
//     for(let j=1; j<=i; j++){
//         process.stdout.write(String.fromCharCode(64+j));
//     }console.log();
// }



// const prompt = require("prompt-sync")();
// let n = Number(prompt("enter number"));
// for(let i=1; i<=n; i++){
//     for(j=1; j<=(n-i+1); j++){
//         process.stdout.write("*");
//     }
//     console.log()
// }




// Mirrored right triangle Pattern
// const prompt = require("prompt-sync")();
// let n = Number(prompt("enter number"));
// for(let i=1; i<=n; i++){
//     //space
//     for(let j=1; j<=n-i; j++){
//         process.stdout.write(" ")

//     }
//     // star
//     for(let k=1; k<=i; k++){
//         process.stdout.write("*");
    
//     }
//     console.log()
    

// }





// const prompt = require("prompt-sync")();
// let n = Number(prompt("enter number"));
// for(let i=1; i<=n; i++){
//     for(let j=1; j<=n-i; j++){
//         process.stdout.write(" ")
//     }
//     // star 
//     for(let j=1; j<=(2*i-1); j++){
//         process.stdout.write("*")
//     }
//     console.log()
// }




// const prompt = require("prompt-sync")();
// let n = Number(prompt("enter number"));
// for(let i=1; i<=n; i++){
//     // 1st star ki position
//     for(let j=1; j<=2*n-1; j++){
//         if(j===i || j===2*n-i){
//         process.stdout.write("*");
//         }
//         else{
//             process.stdout.write(" ")
//         }
//     }
//     //
    
//     console.log()
// }





// X pattern
const prompt = require("prompt-sync")()
let n = Number(prompt("enter number"));
for(let i=1; i<=n; i++){
    for(let j=1; j<=n; j++){
        if(j=== i || j===n-i+1){
            process.stdout.write("*");
        }else{
            process.stdout.write(" ");

        }
        
    }console.log()
}