// let array = [1, 2, 3, 4, 5];
// console.log(array.push(6)); // Adds 6 to the end of the array
// console.log(array); // [1, 2, 3, 4, 5, 6]\
// console.log(array.pop());
//  // Removes the last element (6) from the array
// console.log(array.shift());
// console.log(array); // [2, 3, 4, 5]
// console.log(array.unshift(0)); // Adds 0 to the beginning of the array
// console.log(array); // [0, 1, 2, 3, 4, 5]
// let array2 = [0, 2, 3, 4, 5];
// console.log(array2.splice(1,5))
// console.log(array2); // [0, 2, 3, 4]
// console.log(array2.slice(1, 4)); // [2, 3, 4].
// let numbers = [10, 20, 30, 40, 50];

// let result = numbers.slice(1, 3);

// console.log(result);
// console.log(numbers);
// let numbers = [10, 20, 30, 40, 50];
// // numbers.forEach(function(num){
//     console.log(num);
// }
// let number =[10,20,30,40,50];
// number.forEach(function(num){
//     console.log(num);
// });.
// let number = [10,20,30,40]
// for (let num of number) {
//     console.log(num);
// }
// let students = ["Ayush", "Anurag", "Krish", "Tanu"];
// for(let student of students ){
//     console.log(student);
// }

// let numbers = [11, 20, 31, 40, 50, 61];
// for (let num of numbers){

  

// if (num% 2===0){
//     console.log(num);
// }
// }
//  let numbers = [11, 20, 31, 40, 50, 61];
// for (let num of numbers){

  

// if (num% 2!==0){
//     console.log(num);
// }
// }
// let number =[10,20,30,40]
// for (let num of number){
    
//     let sum = 0;

// sum = sum + num;
// console.log(sum)
// }
// let number = [10, 20, 30, 40];

// let sum = 0;

// for (let num of number) {
//     sum = sum + num;
// }

// console.log(sum);
// let numbers = [12, 45, 23, 67, 34];
// let max =numbers[0]
// for (let num of numbers){
//     if(num > max){
//         max = num;
//     }
// }
// console.log("Largest number:", max);

// let names = ["Aman", "Anurag", "Tannu", "Rahul"];
// for (let array of names){
//     if (array.length>5){
    
//     console.log(array);
//     }
// }
// let numbers = [10, 30, 40, 15, 50, 20];
// let greater = 25[0]
// for (let greater of numbers){
//     if(greater>25){
     
//         console.log(greater)
//     }

// }
// let students = [
//     { name: "Aman", marks: 85 },
//     { name: "Anurag", marks: 45 },
//     { name: "Tannu", marks: 92 },
//     { name: "Rahul", marks: 32 },
//     { name: "Krish", marks: 76 }
// ];

// let total = 0;
// let count = 0;
// let highest = students[0].marks;
// let lowest = students[0].marks;

// console.log("===== STUDENT REPORT =====");

// for (let student of students) {

//     console.log("Name:", student.name);
//     console.log("Marks:", student.marks);

//     // Pass or Fail
//     if (student.marks >= 40) {
//         console.log("Status: Pass");
//     } else {
//         console.log("Status: Fail");
//     }

//     // Calculate total marks
//     total = total + student.marks;

//     // Count passed students
//     if (student.marks >= 40) {
//         count++;
//     }

//     // Find highest marks
//     if (student.marks > highest) {
//         highest = student.marks;
//     }

//     // Find lowest marks
//     if (student.marks < lowest) {
//         lowest = student.marks;
//     }

//     console.log("-------------------");
// }

// console.log("Total Marks:", total);
// console.log("Passed Students:", count);
// console.log("Failed Students:", students.length - count);
// console.log("Highest Marks:", highest);
// console.log("Lowest Marks:", lowest);
// console.log("Average Marks:", total / students.length);
// let num1 = 50;
// let num2 = 10;
// let operator = "*";

// switch (operator) {

//     case "+":
//         console.log("Addition:", num1 + num2);
//         break;

//     case "-":
//         console.log("Subtraction:", num1 - num2);
//         break;

//     case "*":
//         console.log("Multiplication:", num1 * num2);
//         break;

//     case "/":
//         if (num2 !== 0) {
//             console.log("Division:", num1 / num2);
//         } else {
//             console.log("Cannot divide by zero");
//         }
//         break;

//     default:
//         console.log("Invalid Operator");
// }
// let marks = 85;
// let grade;

// if (marks >= 90) {
//     grade = 1;
// } else if (marks >= 80) {
//     grade = 2;
// } else if (marks >= 70) {
//     grade = 3;
// } else if (marks >= 60) {
//     grade = 4;
// } else if (marks >= 40) {
//     grade = 5;
// } else {
//     grade = 6;
// }

// switch (grade) {

//     case 1:
//         console.log("Grade A+");
//         break;

//     case 2:
//         console.log("Grade A");
//         break;

//     case 3:
//         console.log("Grade B");
//         break;

//     case 4:
//         console.log("Grade C");
//         break;

//     case 5:
//         console.log("Grade D");
//         break;

//     case 6:
//         console.log("Fail");
//         break;

//     default:
//         console.log("Invalid Marks");
// }
// let balance = 10000;
// let choice = 2;
// let amount = 2000;

// switch (choice) {

//     case 1:
//         console.log("Your Balance:", balance);
//         break;

//     case 2:
//         balance = balance + amount;

//         console.log("Deposited Amount:", amount);
//         console.log("Updated Balance:", balance);
//         break;

//     case 3:

//         if (amount <= balance) {
//             balance = balance - amount;

//             console.log("Withdraw Successful");
//             console.log("Remaining Balance:", balance);
//         } else {
//             console.log("Insufficient Balance");
//         }

//         break;

//     case 4:
//         console.log("Thank You for Using ATM");
//         break;

//     default:
//         console.log("Invalid Choice");
// }
// let choice = 3;
// let quantity = 2;
// let price;
// let food;

// switch (choice) {

//     case 1:
//         food = "Pizza";
//         price = 200;
//         break;

//     case 2:
//         food = "Burger";
//         price = 100;
//         break;

//     case 3:
//         food = "Sandwich";
//         price = 80;
//         break;

//     case 4:
//         food = "Pasta";
//         price = 150;
//         break;

//     case 5:
//         food = "Cold Coffee";
//         price = 90;
//         break;

//     default:
//         console.log("Invalid Food Choice");
// }

// if (price !== undefined) {
//     let total = price * quantity;

//     console.log("Food:", food);
//     console.log("Quantity:", quantity);
//     console.log("Price:", price);
//     console.log("Total Bill:", total);
// }