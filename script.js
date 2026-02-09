// script.js
// Section 1: TODOs
// TODO: Register submissions from the user on the form.
// TODO: Determine the value of the data submitted and add it to a JavaScript array calle
// TODO: Call the render function to update the table with the new tasks.

// Section 2: App State Variables
let tasks = [];
let completedTasks =[]
const taskForm = document.getElementById("taskForm")
const taskTable = document.getElementById("taskTable")
const completedTaskTable = document.getElementById("completedTaskTable")


// Function to handle form submissions
function handleSubmission(event) {
    event.preventDefault(); // this function stops our form from reloading the page
    // TODO: Get form input values
    let taskName = document.getElementById("taskName").value
    let taskDescription = document.getElementById("taskDescription").value
    let taskDeadline = document.getElementById("taskDeadline").value

    document.getElementById("taskName").value = ""
    document.getElementById("taskDescription").value = ""

    // console.log(taskName)
    // console.log(taskDescription)
    // console.log(taskDeadline)

    // TODO: Validate input fields

    if (taskName == "" || taskDeadline == "") {
        alert('Task name and deadline are required!')
        return;
    }

    // TODO: Update the tasks array
    tasks.push({ name: taskName, description: taskDescription, deadline: taskDeadline })
    render();
}
// Function to render tasks in the table
function render() {
    // TODO: Use array methods to create a new table row of data for each item in the arr
    const header1 = `
    <tr>
        <th>Task name</th>
        <th>Description</th>
        <th>Task deadline</th>
    </tr>
    `

    const header2 = `
    <tr>
        <th>Task name</th>
        <th>Description</th>
    </tr>
    `
    taskTable.innerHTML = header1 + tasks.map((task, index) => `
        <tr class="field">
          <td>${task.name}</td>
          <td>${task.description}</td>
          <td>${task.deadline}</td>
          <td>
            <button class="btn" id="completeBtn" onclick="markTaskComplete(${index})">Complete</button>
          </td>
          <td>
            <button class="btn" id="removeBtn" onclick="removeTask(${index})">Remove</button>
          </td>
        </tr>
      `).join('');

      completedTaskTable.innerHTML = header2 + completedTasks.map(task => `
      <tr>
        <td>${task.name}</td>
        <td>${task.description}</td>
      </tr>
    `).join('');


}

// Function to initialize the table
function init() {
    taskTable.innerHTML = ''; // Clear the table
    tasks = []; // Reset the tasks array
    render(); // Call the render function
}


function removeTask(index){
    tasks.splice(index, 1)
    render()
}

function markTaskComplete(index){
    completedTasks.push(tasks[index])
    removeTask(index)
    render()
}

// Event listener for form submission
taskForm.addEventListener('submit', handleSubmission);

init();