// ==========================================
// SELECT HTML ELEMENTS
// ==========================================

const taskInput = document.getElementById("taskInput");
const category = document.getElementById("category");
const tagInput = document.getElementById("tagInput");
const addBtn = document.getElementById("addBtn");

const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const activeTasks = document.getElementById("activeTasks");
const completedTasks = document.getElementById("completedTasks");

const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");

const emptyMessage = document.getElementById("emptyMessage");

// ==========================================
// LOAD TASKS FROM LOCAL STORAGE
// ==========================================

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


// Current Filter
let currentFilter = "all";

// Filter Buttons
const filterButtons = document.querySelectorAll(".filter-btn");

// ==========================================
// SAVE TASKS
// ==========================================

function saveTasks() {

    localStorage.setItem("tasks", JSON.stringify(tasks));

}

// ==========================================
// UPDATE DASHBOARD
// ==========================================

function updateDashboard() {

    const total = tasks.length;

    const completed = tasks.filter(task => task.done).length;

    const active = total - completed;

    totalTasks.textContent = total;

    activeTasks.textContent = active;

    completedTasks.textContent = completed;

    let progress = 0;

    if (total > 0) {

        progress = (completed / total) * 100;

    }

    progressBar.style.width = progress + "%";

    progressText.textContent = Math.round(progress) + "%";

}

// ==========================================
// DISPLAY TASKS
// ==========================================

function displayTasks() {

    taskList.innerHTML = "";

    // Apply Filter
    let filteredTasks = tasks;

    if (currentFilter === "active") {
        filteredTasks = tasks.filter(task => !task.done);
    }

    if (currentFilter === "done") {
        filteredTasks = tasks.filter(task => task.done);
    }

    // Show Empty Message
    if (filteredTasks.length === 0) {
        emptyMessage.style.display = "block";
    } else {
        emptyMessage.style.display = "none";
    }

    filteredTasks.forEach((task) => {

        const realIndex = tasks.indexOf(task);

        const li = document.createElement("li");

        li.className = task.done ? "task done" : "task";

        li.innerHTML = `

        <div class="info">

            <strong>${task.text}</strong>

           <p class="category">
Category : ${task.category}
</p>

<p class="date">
📅 ${task.createdAt}
</p>

<span class="tag">
#${task.tag}
</span>

        </div>

        <div class="actions">

            <button class="doneBtn">
                ${task.done ? "Undo" : "Done"}
            </button>

            <button class="editBtn">
                Edit
            </button>

            <button class="deleteBtn">
                Delete
            </button>

        </div>

        `;

        // DONE / UNDO
        li.querySelector(".doneBtn").addEventListener("click", () => {

            tasks[realIndex].done = !tasks[realIndex].done;

            saveTasks();

            displayTasks();

        });

        // EDIT
        li.querySelector(".editBtn").addEventListener("click", () => {

            const updatedTask = prompt("Edit Task", task.text);

            if (updatedTask !== null && updatedTask.trim() !== "") {

                tasks[realIndex].text = updatedTask.trim();

                saveTasks();

                displayTasks();

            }

        });

        // DELETE
        li.querySelector(".deleteBtn").addEventListener("click", () => {

            if (confirm("Delete this task?")) {

                tasks.splice(realIndex, 1);

                saveTasks();

                displayTasks();

            }

        });

        taskList.appendChild(li);

    });

    updateDashboard();

}

// ==========================================
// ADD TASK
// ==========================================

addBtn.addEventListener("click", function () {

    const text = taskInput.value.trim();

    if (text === "") {

        alert("Please enter a task.");

        return;

    }

    const task = {

        text: text,

        category: category.value,

        tag: tagInput.value.trim(),

        done: false,

        createdAt: new Date().toLocaleString()

    };

    tasks.push(task);

    saveTasks();

    displayTasks();

    alert("✅ Task Added Successfully!");

    taskInput.value = "";

    tagInput.value = "";

});

// ==========================================
// PRESS ENTER TO ADD TASK
// ==========================================

taskInput.addEventListener("keypress", function (e) {

    if (e.key === "Enter") {

        addBtn.click();

    }

});

// ==========================================
// LOAD PAGE
// ==========================================

displayTasks();

// ==========================
// FILTER BUTTONS
// ==========================

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Remove active class
        filterButtons.forEach(btn => btn.classList.remove("active"));

        // Highlight clicked button
        button.classList.add("active");

        // Update filter
        currentFilter = button.dataset.filter;

        // Refresh tasks
        displayTasks();

    });

});