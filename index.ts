import { log } from "node:console";
import readline from "node:readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// rl.question("Enter a single character: ", (input: string) => {
//     const char: string = input;
//     console.log("You entered:", char);

//   rl.close();
// });

//! 3.Write a program to find the simple interest.


// rl.question("Enter principle amount:", (pInput: string) => {
//     const P = Number(pInput);

//     if(Number.isNaN(P)){
//         console.error("❌ Invalid principal amount");
//         rl.close();
//         return;
//     }
//     rl.question("Enter the Interest:", (rInput: string) => {
//         const R = Number(rInput);
    
//         if(Number(isNaN(R))){
//             console.log("Invalid rate of interest");
//             rl.close()
//             return;
//         }
//         rl.question("Enter total duration", (nInput: string) => {
//             const N = Number(nInput);
        
//             if(Number.isNaN(N)){
//                 console.log("Invalid format of year");
//             } else{
//                 const SI = (P * R * N) / 100;
//                 console.log("✅ Simple Interest:", SI);
//             }
//             rl.close()
//         })
        
//     });
// });


//! 4.Write a program to check whether a student has passed or failed in a subject after he	or she enters their mark (pass mark for a subject is 50 out of 100).




// rl.question("Please enter your marks:", (input: string) => {
//     const marks = Number(input)

//     if(marks < 30){
//         console.log(`${marks} marks, you better to do something else fool😂`);
//     } else {
//         console.log("You are passed ");
//     }

//     rl.close()
// });



//! 5.Write a program to show the grade obtained by a student after he/she enters their total mark percentage.


// rl.question("Please enter your mark:", (input: string) => {
//     const marks = Number(input);

//     switch(Math.floor(marks / 10)){

//         case 10:
//         case 9: 
//             console.log("O Grade");
//             break;

//         case 8:
//             console.log("A Grade");
//             break;
//         case 7:
//             console.log("B Grade");
//             break;
//         case 6:
//             console.log("C Grade");
//             break;
//         case 5:
//             console.log("D Grade");
//             break;
//         case 4:
//             console.log("E Grade");
//             break;
//         case 3:
//             console.log("F Grade");
//             break;
//         case 2:
//             console.log("F Grade");
//             break;
//         case 1:
//             console.log("F Grade");
//             break;
            
//         default:
//             console.log("Grade: F");        
//     }

//     rl.close()
// });



//! 6.Using the ‘switch case’ write a program to accept an input number from the user and output the day as follows.



// rl.question("Enter the day:", (input: string) => {
//     const day = Number(input);

//     let Invalid;

//     if(day > 7){
        
//     }

//     switch(day){
//         case 1:
//             console.log("Sunday");
//             break

//         case 2:
//             console.log("Monday");
//             break

//         case 3:
//             console.log("Tuesday");
//             break

//         case 4:
//             console.log("Wednesday");
//             break

//         case 5:
//             console.log("Thursday");
//             break

//         case 6:
//             console.log("Friday");
//             break
//         case 7:
//             console.log("Saturday");
//             break

//         default:
//             console.log("Invalid entry");
            
//     }

//     rl.close()
// });



//! 7.Write a program to print the multiplication table of given numbers. Accept an input from the user and display its multiplication table




// rl.question("Enter a number:", (input: string) => {
//     const number = Number(input);

//     if(number === 0){
//         console.log("Zero has no multiplication table");
//         rl.close()
//         return;
//     }

//     for(let i = 1; i <= 10; i++){
//         console.log(number * i)
//     }

//     rl.close()
// })



//! 8.Write a program to find the sum of all the odd numbers for a given limit



// rl.question("Enter a limit:", (input: string) => {
//     const number = Number(input);

//     if (Number.isNaN(input)) {
//         console.log("Invalid input");
//         rl.close();
//         return;
//     }

//     let sum = 0

//     for(let i = 1; i <= number; i++){
//         if(i % 2 !== 0){
//             sum += i
//         }
//     }

//     console.log("Sum of odd numbers =", sum);

//     rl.close()
// })

//! 9.Write a program to print the following pattern (hint: use nested loop)
// 1
// 1 2
// 1 2 3
// 1 2 3 4
// 1 2 3 4 5


// function makePattern(num: number){
//     for(let i = 1; i <= num; i ++){
//         let row = "";
//         for(let j = 1; j <= i; j++){
//             row += i;        
//         }
//         console.log(row);
        
//     }
// }

// makePattern(5)


// function makePattern(num: number){
//     for(let i = 1; i <= num; i++){
//         let row = "";
//         for(let j = 1; j <= i; j++){
//             row += j;
//         }
//         console.log(row);
        
//     }
// }

// makePattern(5)


//! 10.Write a program to interchange the values of two arrays.


// rl.question("Enter the size of the array:", (sizeInput: string) => {
//     const size = Number(sizeInput);

//     if (Number.isNaN(size) || size <= 0) {
//         console.log("Invalid size");
//         rl.close();
//         return;
//     }

//     rl.question("Enter the values of Array 1:", (arr1Input: string) => {
//         const array1 = arr1Input.split(",").map(Number);

//         if (array1.length !== size) {
//             console.log("Array 1 size mismatch");
//             rl.close();
//             return;
//         }

//         rl.question("Enter the values of Array 2: ", (arr2Input: string) => {
//             const array2 = arr2Input.split(",").map(Number);
      
//             if (array2.length !== size) {
//               console.log("Array 2 size mismatch");
//               rl.close();
//               return;
//             }

//             const temp = [...array1];
//             array1.length = 0
//             array1.push(...array2);
//             array2.length = 0;
//             array2.push(...temp);

//             console.log("Arrays after swapping:");
//             console.log("Array1:", array1.join(", "));
//             console.log("Array2:", array2.join(", "));
      
//             rl.close();
//         })

//     });

// })



//!  11.Write a program to find the number of even numbers in an array


// rl.question("Enter the size of Array:", (sizeInput: string) => {
//     const size = Number(sizeInput);

//     if(Number.isNaN(size)){
//         console.log("Invalid");
//         rl.close();
//         return
//     }

//     rl.question("Enter the values of the Array:", (arrInput: string) => {
//         const array = arrInput.split(",").map(Number);

//         if(array.length !== size){
//             console.log("Number of elemeents in array is not matching"); 
//         };

//         const evenArr = array.filter(num => num % 2 === 0);

//         console.log(evenArr.length);

//         rl.close()    
//     });
// })


//! 12.Write a program to sort an array in descending order



// rl.question("Enter the size of Array:", (sizeInput: string) => {
//     const size = Number(sizeInput);

//     if(Number.isNaN(size)){
//         console.log("Invalid");
//         rl.close();
//         return
//     }

//     rl.question("Enter the values of the Array:", (arrInput: string) => {
//         const array = arrInput.split(",").map(Number);

//         if(array.length !== size){
//             console.log("Number of elemeents in array is not matching"); 
//         };

//         const sorted = array.sort()
//         console.log(sorted);
        
//         rl.close()    
//     });
// })


//! 13. Write a program to identify whether a string is a palindrome or not


// rl.question("Enter a string:", (input: string) => {
//     const reversed = input.split('').reverse().join('');

//     if(input === reversed){
//         console.log(`The word '${input}' is palindrome`);
//     } else {
//         console.log(`The word '${input}' is not palindrome`);
        
//     }

//     rl.close()
// });


//! Write a program to add to two dimensional arrays













