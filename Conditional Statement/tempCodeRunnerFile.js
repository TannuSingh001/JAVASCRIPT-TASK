// let products = [
//     { name: "Laptop", price: 50000, quantity: 1 },
//     { name: "Mouse", price: 500, quantity: 2 },
//     { name: "Keyboard", price: 1500, quantity: 1 },
//     { name: "Monitor", price: 12000, quantity: 1 },
//     { name: "Headphones", price: 2000, quantity: 2 }
// ];

// let total = 0;
// let discount = 0;

// console.log("===== SHOPPING CART =====");

// for (let product of products) {

//     let itemTotal = product.price * product.quantity;

//     console.log("Product:", product.name);
//     console.log("Price:", product.price);
//     console.log("Quantity:", product.quantity);
//     console.log("Item Total:", itemTotal);

//     total += itemTotal;

//     if (itemTotal >= 10000) {
//         console.log("Premium Product");
//     } else {
//         console.log("Regular Product");
//     }

//     console.log("-------------------");
// }

// if (total >= 50000) {
//     discount = total * 0.10;
// } else if (total >= 20000) {
//     discount = total * 0.05;
// }

// let finalAmount = total - discount;

// console.log("Subtotal:", total);
// console.log("Discount:", discount);
// console.log("Final Amount:", finalAmount);
// let students = [
//     { name: "Aman", marks: 85 },
//     { name: "Anurag", marks: 45 },
//     { name: "Tannu", marks: 92 },
//     { name: "Rahul", marks: 32 },
//     { name: "Krish", marks: 76 }
// ];

// let total = 0;
// let passed = 0;
// let failed = 0;
// let topper = students[0];

// console.log("===== STUDENT REPORT =====");

// for (let student of students) {

//     console.log("Name:", student.name);
//     console.log("Marks:", student.marks);

//     if (student.marks >= 40) {
//         console.log("Status: Pass");
//         passed++;
//     } else {
//         console.log("Status: Fail");
//         failed++;
//     }

//     if (student.marks > topper.marks) {
//         topper = student;
//     }

//     if (student.marks >= 80) {
//         console.log("Grade: A");
//     } else if (student.marks >= 60) {
//         console.log("Grade: B");
//     } else if (student.marks >= 40) {
//         console.log("Grade: C");
//     } else {
//         console.log("Grade: F");
//     }

//     total += student.marks;

//     console.log("-------------------");
// }

// console.log("Total Marks:", total);
// console.log("Average:", total / students.length);
// console.log("Passed:", passed);
// console.log("Failed:", failed);
// console.log("Topper:", topper.name);
// console.log("Highest Marks:", topper.marks);
// let employees = [
//     { name: "Aman", salary: 25000 },
//     { name: "Rahul", salary: 35000 },
//     { name: "Tannu", salary: 50000 },
//     { name: "Krish", salary: 18000 },
//     { name: "Anurag", salary: 40000 }
// ];

// let totalSalary = 0;
// let highestSalary = employees[0];
// let lowestSalary = employees[0];
// let count = 0;

// console.log("===== EMPLOYEE REPORT =====");

// for (let employee of employees) {

//     console.log("Employee:", employee.name);
//     console.log("Salary:", employee.salary);

//     if (employee.salary >= 30000) {
//         console.log("Category: High Salary");
//         count++;
//     } else {
//         console.log("Category: Normal Salary");
//     }

//     if (employee.salary > highestSalary.salary) {
//         highestSalary = employee;
//     }

//     if (employee.salary < lowestSalary.salary) {
//         lowestSalary = employee;
//     }

//     let bonus = 0;

//     if (employee.salary >= 40000) {
//         bonus = employee.salary * 0.10;
//     } else {
//         bonus = employee.salary * 0.05;
//     }

//     console.log("Bonus:", bonus);
//     console.log("Total Salary:", employee.salary + bonus);

//     totalSalary += employee.salary;

//     console.log("-------------------");
// }

// console.log("Total Employees:", employees.length);
// console.log("Total Salary:", totalSalary);
// console.log("Average Salary:", totalSalary / employees.length);
// console.log("High Salary Employees:", count);
// console.log("Highest Paid:", highestSalary.name);
// console.log("Lowest Paid:", lowestSalary.name);
// let students = [
//     { name: "Aman", marks: [80, 75, 90] },
//     { name: "Tannu", marks: [95, 88, 92] },
//     { name: "Rahul", marks: [30, 45, 50] },
//     { name: "Krish", marks: [65, 70, 60] }
// ];

// for (let student of students) {

//     let total = 0;

//     for (let mark of student.marks) {
//         total += mark;
//     }

//     let average = total / student.marks.length;

//     console.log("Student:", student.name);
//     console.log("Total:", total);
//     console.log("Average:", average);

//     if (average >= 80) {
//         console.log("Grade: A");
//     } else if (average >= 60) {
//         console.log("Grade: B");
//     } else if (average >= 40) {
//         console.log("Grade: C");
//     } else {
//         console.log("Grade: Fail");
//     }

//     console.log("----------------");
// }
// let products = [
//     { name: "Laptop", stock: 10, price: 50000 },
//     { name: "Mouse", stock: 0, price: 500 },
//     { name: "Keyboard", stock: 5, price: 1500 },
//     { name: "Monitor", stock: 2, price: 12000 },
//     { name: "Headphones", stock: 0, price: 2000 }
// ];

// let available = 0;
// let outOfStock = 0;
// let totalValue = 0;

// for (let product of products) {

//     console.log("Product:", product.name);

//     if (product.stock > 0) {
//         console.log("Status: Available");
//         available++;
//     } else {
//         console.log("Status: Out of Stock");
//         outOfStock++;
//     }

//     totalValue += product.stock * product.price;

//     console.log("----------------");
// }

// console.log("Available Products:", available);
// console.log("Out of Stock:", outOfStock);
// console.log("Total Inventory Value:", totalValue);
// let products = [
//     "Laptop",
//     "Mobile",
//     "Keyboard",
//     "Mouse",
//     "Monitor",
//     "Headphones"
// ];

// let searchProduct = "Mouse";
// let found = false;

// for (let product of products) {

//     if (product === searchProduct) {
//         console.log("Product Found:", product);
//         found = true;
//         break;
//     }
// }

// if (found === false) {
//     console.log("Product Not Found");
// }
// let employees = [
//     { name: "Aman", attendance: "Present" },
//     { name: "Rahul", attendance: "Absent" },
//     { name: "Tannu", attendance: "Present" },
//     { name: "Krish", attendance: "Present" },
//     { name: "Anurag", attendance: "Absent" }
// ];

// let present = 0;
// let absent = 0;

// for (let employee of employees) {

//     console.log("Employee:", employee.name);

//     if (employee.attendance === "Present") {
//         console.log("Attendance: Present");
//         present++;
//     } else {
//         console.log("Attendance: Absent");
//         absent++;
//     }
// }

// console.log("Total Employees:", employees.length);
// console.log("Present:", present);
// console.log("Absent:", absent);
// console.log("Attendance Percentage:", (present / employees.length) * 100);
// let products = [
//     "Laptop",
//     "Mobile",
//     "Keyboard",
//     "Mouse",
//     "Monitor",
//     "Headphones"
// ];

// let searchProduct = "Mouse";
// let found = false;

// for (let product of products) {

//     if (product === searchProduct) {
//         console.log("Product Found:", product);
//         found = true;
//         break;
//     }
// }

// if (found === false) {
//     console.log("Product Not Found");
// }