// console.assert(74<85)
// console.assert(age>18)
// console.clear()
// let heading = document.getElementById("heading");
// let para = document.getElementById("para");
// let button = document.getElementById("btn");

// button.addEventListener("click", function() {

//     heading.innerText = "Welcome to JavaScript DOM";

//     para.innerText = "You have successfully changed the text.";

//     heading.style.color = "blue";

//     para.style.fontSize = "20px";

//     para.style.fontWeight = "bold";

// });
// let red = document.getElementById("red");
// let blue = document.getElementById("blue");
// let green = document.getElementById("green");
// let reset = document.getElementById("reset");

// red.addEventListener("click", function() {
//     document.body.style.backgroundColor = "red";
// });

// blue.addEventListener("click", function() {
//     document.body.style.backgroundColor = "blue";
// });

// green.addEventListener("click", function() {
//     document.body.style.backgroundColor = "green";
// });

// reset.addEventListener("click", function() {
//     document.body.style.backgroundColor = "white";
// });
// let password = document.getElementById("password");
// let showBtn = document.getElementById("show");
// let hideBtn = document.getElementById("hide");
// let message = document.getElementById("message");

// showBtn.addEventListener("click", function() {

//     password.type = "text";

//     message.innerText = "Password is visible";

//     message.style.color = "green";

// });

// hideBtn.addEventListener("click", function() {

//     password.type = "password";

//     message.innerText = "Password is hidden";

//     message.style.color = "red";

// });
// let english = document.getElementById("english");
// let maths = document.getElementById("maths");
// let computer = document.getElementById("computer");

// let button = document.getElementById("calculate");

// let total = document.getElementById("total");
// let percentage = document.getElementById("percentage");
// let grade = document.getElementById("grade");
// let result = document.getElementById("result");

// button.addEventListener("click", function() {

//     let e = Number(english.value);
//     let m = Number(maths.value);
//     let c = Number(computer.value);

//     if (
//         english.value === "" ||
//         maths.value === "" ||
//         computer.value === ""
//     ) {
//         result.innerText = "Please enter all marks";
//         return;
//     }

//     if (
//         e < 0 || e > 100 ||
//         m < 0 || m > 100 ||
//         c < 0 || c > 100
//     ) {
//         result.innerText = "Enter marks between 0 and 100";
//         return;
//     }

//     let sum = e + m + c;

//     let percent = sum / 3;

//     total.innerText = "Total Marks: " + sum;

//     percentage.innerText = "Percentage: " + percent.toFixed(2) + "%";

//     if (e >= 33 && m >= 33 && c >= 33) {

//         result.innerText = "Pass";

//         if (percent >= 90) {
//             grade.innerText = "Grade A+";
//         }
//         else if (percent >= 75) {
//             grade.innerText = "Grade A";
//         }
//         else if (percent >= 60) {
//             grade.innerText = "Grade B";
//         }
//         else {
//             grade.innerText = "Grade C";
//         }

//     }
//     else {

//         result.innerText = "Fail";

//         grade.innerText = "Grade F";

//     }

// });
// let input = document.getElementById("taskInput");

// let addBtn = document.getElementById("addBtn");

// let taskList = document.getElementById("taskList");

// let message = document.getElementById("message");

// let tasks = [];

// addBtn.addEventListener("click", function() {

//     let task = input.value.trim();

//     if (task === "") {

//         message.innerText = "Please enter a task";

//         return;

//     }

//     tasks.push(task);

//     displayTasks();

//     input.value = "";

//     message.innerText = "Task added successfully";

// });

// function displayTasks() {

//     taskList.innerHTML = "";

//     tasks.forEach(function(task, index) {

//         let li = document.createElement("li");

//         let span = document.createElement("span");

//         span.innerText = task;

//         let completeBtn = document.createElement("button");

//         completeBtn.innerText = "Complete";

//         completeBtn.addEventListener("click", function() {

//             span.style.textDecoration = "line-through";

//         });

//         let deleteBtn = document.createElement("button");

//         deleteBtn.innerText = "Delete";

//         deleteBtn.addEventListener("click", function() {

//             tasks.splice(index, 1);

//             displayTasks();

//         });

//         li.appendChild(span);

//         li.appendChild(completeBtn);

//         li.appendChild(deleteBtn);

//         taskList.appendChild(li);

//     });

// }