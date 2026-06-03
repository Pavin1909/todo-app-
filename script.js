const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const filterButtons = document.querySelectorAll(".filter-btn");

let tasks = [];
let currentFilter = "all";

/* LOAD TASKS */

function loadTasks(){

    const savedTasks =
    localStorage.getItem("tasks");

    tasks =
    savedTasks
    ? JSON.parse(savedTasks)
    : [];

}

/* SAVE TASKS */

function saveTasks(){

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

}

/* RENDER */

function renderTasks(){

    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if(currentFilter === "active"){

        filteredTasks =
        tasks.filter(
            task => !task.completed
        );

    }

    if(currentFilter === "completed"){

        filteredTasks =
        tasks.filter(
            task => task.completed
        );

    }

    filteredTasks.forEach(task => {

        const li =
        document.createElement("li");

        li.className =
        task.completed
        ? "task completed"
        : "task";

        li.dataset.id = task.id;

        li.innerHTML = `

        <div>

            <input
                type="checkbox"
                class="toggle-task"
                ${task.completed ? "checked" : ""}
            >

            <span>
                ${task.text}
            </span>

        </div>

        <div class="task-actions">

            <button class="edit-btn">
                Edit
            </button>

            <button class="delete-btn">
                Delete
            </button>

        </div>

        `;

        taskList.appendChild(li);

    });

}

/* ADD TASK */

addBtn.addEventListener("click", () => {

    const text =
    taskInput.value.trim();

    if(text === "") return;

    tasks.push({

        id:Date.now(),

        text:text,

        completed:false

    });

    saveTasks();

    renderTasks();

    taskInput.value = "";

});

/* EVENT DELEGATION */

taskList.addEventListener(
"click",
(event)=>{

    const taskElement =
    event.target.closest(".task");

    if(!taskElement) return;

    const taskId =
    Number(taskElement.dataset.id);

    const task =
    tasks.find(
        task => task.id === taskId
    );

    /* DELETE */

    if(
        event.target.classList.contains(
            "delete-btn"
        )
    ){

        tasks =
        tasks.filter(
            task => task.id !== taskId
        );

        saveTasks();

        renderTasks();

    }

    /* EDIT */

    if(
        event.target.classList.contains(
            "edit-btn"
        )
    ){

        const newText =
        prompt(
            "Edit task:",
            task.text
        );

        if(
            newText &&
            newText.trim() !== ""
        ){

            task.text =
            newText.trim();

            saveTasks();

            renderTasks();

        }

    }

});

/* TOGGLE COMPLETE */

taskList.addEventListener(
"change",
(event)=>{

    if(
        event.target.classList.contains(
            "toggle-task"
        )
    ){

        const taskElement =
        event.target.closest(".task");

        const taskId =
        Number(taskElement.dataset.id);

        const task =
        tasks.find(
            task => task.id === taskId
        );

        task.completed =
        !task.completed;

        saveTasks();

        renderTasks();

    }

});

/* FILTERS */

filterButtons.forEach(button => {

    button.addEventListener(
    "click",
    ()=>{

        filterButtons.forEach(btn =>
            btn.classList.remove(
                "active"
            )
        );

        button.classList.add(
            "active"
        );

        currentFilter =
        button.dataset.filter;

        renderTasks();

    });

});

/* START */

loadTasks();

renderTasks();