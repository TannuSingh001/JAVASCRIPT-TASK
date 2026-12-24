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
// let students = [
//    { name: "Rahul", age: 21, marks: 65 },
//     { name: "Tannu", age: 22, marks: 92 },
//     { name: "Anurag", age: 20, marks: 35 },
// ]

// let number = [ 10, 20, 30, 40 ]
// let result = number.map(num => num*2)
// console.log(result)
// let numbers = [2, 3, 4, 5];

// let result = numbers.map(num => num * num);

// console.log(result);
// let numbers = [10, 20, 30, 40];

// let result = numbers.map(num => num + 10);

// console.log(result);
// let names = ["tannu", "aman", "rahul"];

// let result = names.map(name => name.toUpperCase());

// console.log(result);
// let names = ["AMAN", "RAHUL", "TANNU"];

// let result = names.map(name => name.toLowerCase());

// console.log(result);
// let marks = [80, 70, 90, 60];

// let result = marks.map(mark => mark + "%");

// console.log(result);/
// let students = [
//     {name: "Tannu", age: 21},
//     {name: "Aman", age: 22},
//     {name: "Rahul", age: 23}
// ];

// let result = students.map(student => student.name);

// console.log(result);
// let products = [
//     {name: "Laptop", price: 50000, quantity: 2},
//     {name: "Mobile", price: 20000, quantity: 3},
//     {name: "Tablet", price: 15000, quantity: 1}
// ];

// let result = products.map(product => ({
//     name: product.name,
//     total: product.price * product.quantity
// }));

// console.log(result);
// let students = [
//     {
//         name: "Tannu",
//         roll: 101,
//         subjects: ["JavaScript", "Maths", "English"],
//         marks: [90, 85, 80]
//     },
//     {
//         name: "Aman",
//         roll: 102,
//         subjects: ["JavaScript", "Maths", "English"],
//         marks: [70, 65, 75]
//     },
//     {
//         name: "Rahul",
//         roll: 103,
//         subjects: ["JavaScript", "Maths", "English"],
//         marks: [30, 80, 60]
//     }
// ];

// let result = students.map(student => {
//     let total = student.marks.reduce((sum, mark) => sum + mark, 0);
//     let percentage = total / student.marks.length;

//     let highest = Math.max(...student.marks);
//     let lowest = Math.min(...student.marks);

//     let status = student.marks.every(mark => mark >= 33)
//         ? "Pass" : "Fail";

//     return {
//         name: student.name,
//         roll: student.roll,
//         total: total,
//         percentage: percentage.toFixed(2),
//         highest: highest,
//         lowest: lowest,
//         status: status
//     };
// });

// console.log(result);
// let students = [45, 60, 75, 80, 90, 35, 55, 65, 70, 95];

// let result = students.map(function(mark) {

//     let bonus = 5;
//     let updatedMarks = mark + bonus;

//     let status;

//     if (updatedMarks >= 40) {
//         status = "Pass";
//     }
//     else {
//         status = "Fail";
//     }

//     return {
//         originalMarks: mark,
//         bonusMarks: bonus,
//         finalMarks: updatedMarks,
//         result: status
//     };

// });

// console.log("Original Student Marks:");
// console.log(students);

// console.log("Final Student Results:");
// console.log(result);
// let students = [
//     {name: "Tannu", roll: 101, english: 85, maths: 90, computer: 95},
//     {name: "Aman", roll: 102, english: 70, maths: 65, computer: 80},
//     {name: "Rahul", roll: 103, english: 30, maths: 45, computer: 60},
//     {name: "Anurag", roll: 104, english: 90, maths: 95, computer: 88},
//     {name: "Krish", roll: 105, english: 40, maths: 35, computer: 50}
// ];

// let result = students.map(function(student) {

//     let total =
//         student.english +
//         student.maths +
//         student.computer;

//     let percentage = total / 3;

//     let status;

//     if (
//         student.english >= 33 &&
//         student.maths >= 33 &&
//         student.computer >= 33
//     ) {
//         status = "Pass";
//     }
//     else {
//         status = "Fail";
//     }

//     let grade;

//     if (percentage >= 90) {
//         grade = "A+";
//     }
//     else if (percentage >= 75) {
//         grade = "A";
//     }
//     else if (percentage >= 60) {
//         grade = "B";
//     }
//     else if (percentage >= 40) {
//         grade = "C";
//     }
//     else {
//         grade = "F";
//     }

//     return {
//         name: student.name,
//         roll: student.roll,
//         totalMarks: total,
//         percentage: percentage.toFixed(2),
//         status: status,
//         grade: grade
//     };

// });

// console.log("College Result:");
// console.log(result);
// let employees = [
//     {name: "Tannu", salary: 30000, experience: 3},
//     {name: "Aman", salary: 25000, experience: 1},
//     {name: "Rahul", salary: 40000, experience: 5},
//     {name: "Anurag", salary: 35000, experience: 4},
//     {name: "Krish", salary: 20000, experience: 2}
// ];

// let result = employees.map(function(employee) {

//     let bonus;

//     if (employee.experience >= 5) {
//         bonus = employee.salary * 20 / 100;
//     }
//     else if (employee.experience >= 3) {
//         bonus = employee.salary * 15 / 100;
//     }
//     else {
//         bonus = employee.salary * 10 / 100;
//     }

//     let updatedSalary = employee.salary + bonus;

//     let annualSalary = updatedSalary * 12;

//     let category;

//     if (updatedSalary >= 40000) {
//         category = "Senior Salary";
//     }
//     else if (updatedSalary >= 25000) {
//         category = "Medium Salary";
//     }
//     else {
//         category = "Junior Salary";
//     }

//     return {
//         name: employee.name,
//         experience: employee.experience,
//         oldSalary: employee.salary,
//         bonus: bonus,
//         updatedSalary: updatedSalary,
//         annualSalary: annualSalary,
//         category: category
//     };

// });

// console.log("Employee Salary Report:");
// console.log(result);