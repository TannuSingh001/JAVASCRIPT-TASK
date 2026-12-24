// let studentvname = "Tannu";
// let studentage = 20;
// let studentcourse = "JavaScript";
//  function myfunction(){
   
//  alert("Name: " + studentvname + "\nAge: " + studentage + "\nCourse: " + studentcourse);
//  }
// let EmployeeName ="tannu";
//  let EmployeeAge = 20;
// let monthlysalary = 20000;
// // let Department = "IT";
// let isPermanent = true;
// let students = [
//     { name: "Aman", age: 20, marks: 85 },
//     { name: "Rahul", age: 21, marks: 65 },
//     { name: "Tannu", age: 22, marks: 92 },
//     { name: "Anurag", age: 20, marks: 35 },
//     { name: "Krish", age: 23, marks: 75 }
// ];

// students.forEach(function(student) {

//     console.log("Name:", student.name);
//     console.log("Age:", student.age);
//     console.log("Marks:", student.marks);

//     console.log("----------------");

// });
// let numbers = [10, 15, 20, 25, 30, 35, 40, 45, 50, 55];

// let even = [];
// let odd = [];

// numbers.forEach(function(num) {

//     if (num % 2 === 0) {
//         even.push(num);
//     } else {
//         odd.push(num);
//     }

// });

// console.log("Even Numbers:", even);
// console.log("Odd Numbers:", odd);
// let numbers = [10, 15, 20, 25, 30, 35, 40, 45, 50, 55];

// let even = [];
// let odd = [];

// numbers.forEach(function(num) {

//     if (num % 2 === 0) {
//         even.push(num);
//     } else {
//         odd.push(num);
//     }

// });

// console.log("Even Numbers:", even);
// console.log("Odd Numbers:", odd);
// let numbers = [10, 15, 20, 25, 30, 35, 40, 45, 50, 55];

// let even = [];
// let odd = [];

// numbers.forEach(function(num) {

//     if (num % 2 === 0) {
//         even.push(num);
//     } else {
//         odd.push(num);
//     }

// });

// console.log("Even Numbers:", even);
// console.log("Odd Numbers:", odd);
// let students = [
//     { name: "Aman", marks: 85 },
//     { name: "Rahul", marks: 65 },
//     { name: "Tannu", marks: 95 },
//     { name: "Anurag", marks: 45 },
//     { name: "Krish", marks: 75 }
// ];

// let highest = students[0];
// let lowest = students[0];

// students.forEach(function(student) {

//     if (student.marks > highest.marks) {
//         highest = student;
//     }

//     if (student.marks < lowest.marks) {
//         lowest = student;
//     }

// });

// console.log("Highest Marks:", highest.name, highest.marks);
// console.log("Lowest Marks:", lowest.name, lowest.marks);
// let students = [
//     { name: "Aman", marks: [80, 75, 90] },
//     { name: "Rahul", marks: [35, 45, 50] },
//     { name: "Tannu", marks: [95, 98, 92] },
//     { name: "Anurag", marks: [60, 70, 65] }
// ];

// students.forEach(function(student) {

//     let total = 0;

//     student.marks.forEach(function(mark) {
//         total += mark;
//     });

//     let percentage = (total / 300) * 100;

//     console.log("Student:", student.name);
//     console.log("Total Marks:", total);
//     console.log("Percentage:", percentage.toFixed(2) + "%");

//     if (percentage >= 90) {
//         console.log("Grade: A+");
//     } else if (percentage >= 80) {
//         console.log("Grade: A");
//     } else if (percentage >= 60) {
//         console.log("Grade: B");
//     } else if (percentage >= 40) {
//         console.log("Grade: C");
//     } else {
//         console.log("Grade: Fail");
//     }

//     console.log("----------------");

// });
// let products = [
//     { name: "Laptop", category: "Electronics", price: 50000, stock: 5 },
//     { name: "Shirt", category: "Clothing", price: 1500, stock: 10 },
//     { name: "Shoes", category: "Footwear", price: 2500, stock: 0 },
//     { name: "Mobile", category: "Electronics", price: 20000, stock: 8 },
//     { name: "Watch", category: "Accessories", price: 3000, stock: 4 }
// ];

// let totalValue = 0;

// products.forEach(function(product) {

//     console.log("Product:", product.name);
//     console.log("Category:", product.category);
//     console.log("Price:", product.price);
//     console.log("Stock:", product.stock);

//     if (product.stock > 0) {

//         let value = product.price * product.stock;

//         totalValue += value;

//         if (product.price > 10000) {
//             console.log("Discount: 10%");
//             console.log("Discounted Price:", product.price * 0.90);
//         } else {
//             console.log("No Discount");
//         }

//     } else {

//         console.log("Product Out of Stock");

//     }

//     console.log("----------------");

// });

// console.log("Total Stock Value:", totalValue);