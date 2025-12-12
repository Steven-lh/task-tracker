document.addEventListener("DOMContentLoaded", e => {

    const input = document.getElementById("task-input");
    const dynamicTask = document.getElementById("dynamic-task");

    const tasks = [];

    function createTask() {
        const inputValue = input.value.trim();
        tasks.push({
            text: inputValue,
            done: false
        });
        renderTask();
    }

    function deleteTask(e) {
        const taskContainer = e.target.closest("[data-id]");
        const id = Number(taskContainer.dataset.id);
        tasks.splice(id, 1);
        dynamicTask.innerHTML = ``;
        renderTask();
    }

    function checkTask(e){
        const taskContainer = e.target.closest("[data-id]")
        const indexContainer = taskContainer.dataset.id;
        tasks[indexContainer].done = e.target.checked;

        taskContainer.classList.toggle("opacity-60", "line-through", e.target.checked);
        renderTask()
    }

    function renderTask() {
        dynamicTask.innerHTML = ``;
        
        const pending = tasks.filter(task => !task.done);
        const completed = tasks.filter(task => task.done)

        const orderedTask = [...pending, ...completed];

        orderedTask.forEach((inputValue, i) => {
            const divTask = document.createElement("div")
            divTask.innerHTML = `
            <div class="flex flex-row p-1 mt-6 justify-between items-center border-b-2 border-gray-300 transition-all duration-300 ${inputValue.done ? "line-through" : ""}" data-id="${i}">
                <div class="flex items-center gap-2 ${inputValue.done ? "opacity-60" : ""}">
                    <input type="checkbox" class="check-task size-6" ${inputValue.done ? "checked" : ""}>
                    <p class="text-3xl ml-3">${inputValue.text}</p>
                </div>
                <button id="delete-button">
                    <svg width="40" height="40">
                        <use href="./assets/sprites.svg#delete"></use>
                    </svg>
                </button>
            </div>
            `;
            dynamicTask.appendChild(divTask);
        });
        input.value = ``;

        tasks.length = 0;
        tasks.push(...orderedTask);
    }

    document.addEventListener("submit", e => {
        if (e.target.id === "task-form") {
            e.preventDefault();
            createTask();

        }
    })

    document.addEventListener("click", e => {
        if (e.target.closest("#delete-button")) {
            deleteTask(e);
        }

        if (e.target.classList.contains("check-task")){
            checkTask(e);
        }
    });

});