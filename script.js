// ===============================
// Part 1: Variables & Conditionals
// ===============================
let userName = "Student";
let isLoggedIn = true;

if (isLoggedIn) {
  console.log("Welcome, " + userName + "!");
} else {
  console.log("Please log in.");
}

// ===============================
// Part 2: Functions
// ===============================

// Function 1: Add a task to the list
function addTask(task) {
  const li = document.createElement("li");
  li.textContent = task;

  // Add a delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "❌";
  deleteBtn.style.marginLeft = "10px";

  // Event to remove the task
  deleteBtn.addEventListener("click", function() {
    li.remove();
  });

  li.appendChild(deleteBtn);
  document.getElementById("todo-list").appendChild(li);
}

// Function 2: Greet the user
function greetUser(name) {
  alert("Hello, " + name + "! Let's code JavaScript 🚀");
}

// ===============================
// Part 3: Loops
// ===============================

let numbers = [1, 2, 3, 4, 5];

// Example 1: for loop
for (let i = 0; i < numbers.length; i++) {
  console.log("Number (for loop): " + numbers[i]);
}

// Example 2: for...of loop
for (let num of numbers) {
  console.log("Number (for...of loop): " + num);
}

// ===============================
// Part 4: DOM Interactions
// ===============================

// 1. Select elements
const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");

// 2. Add event listener to button
addBtn.addEventListener("click", function() {
  const task = input.value;
  if (task) {
    addTask(task);   // Call custom function
    input.value = ""; // Clear input
  }
});

// 3. Call greetUser when page loads
window.onload = function() {
  greetUser(userName);
};