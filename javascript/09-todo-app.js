const form = document.getElementById("taskForm");
const taskListContainer = document.getElementById("taskListContainer");

const todo_tasks = window.localStorage.getItem("todo_tasks");
// todo_tasks = '[]'
let tasks = []; // typeof Array
if (todo_tasks) {
  tasks = JSON.parse(todo_tasks);
}

prepareTaskList();

form.addEventListener("submit", (event) => {
  event.preventDefault();

  // form data
  const form_data = new FormData(event.target);

  const new_task = form_data.get("task");
  const is_task_checked = form_data.getAll("is_task_checked");

  tasks.push(new_task);

  prepareTaskList();

  window.localStorage.setItem("todo_tasks", JSON.stringify(tasks));

  form.reset();

  // Save or update our localstorage with new task list
});
// this is a function
function prepareTaskList() {
  let taskHTMLContent = "";

  for (let index = 0; index < tasks.length; index++) {
    // execute this block if count is less than total array length
    let todo = tasks[index];
    let task_text = todo;
    let is_checked = false;
    if (typeof todo === "object") {
      task_text = todo.task;
      is_checked = todo.is_checked;
    }
    taskHTMLContent = `${taskHTMLContent}
      <li 
       class="task-list-item" 
       id="taskListItem-${index}" 
       style="${is_checked ? "text-decoration:line-through; opacity: .6" : ""}"
      >
        <div>
          <input 
            id="task-checkbox-${index}"
            type="checkbox"
            name="is_task_checked"
            ${Boolean(is_checked) ? "checked" : ""}
          />
        </div>
        <div>${task_text}</div>
      </li>
    `;
  }

  taskListContainer.innerHTML = taskHTMLContent;
}

taskListContainer.addEventListener("change", (event) => {
  if (event.target && event.target.name === "is_task_checked") {
    const checkbox = event.target;
    const checkbox_id = checkbox.id;

    const index = Number(checkbox_id.replace("task-checkbox-", ""));
    const is_checked = checkbox.checked;
    const checkbox_item = tasks[index];

    const listItem = document.getElementById(`taskListItem-${index}`);

    if (is_checked) {
      listItem.style.textDecoration = "line-through";
      listItem.style.opacity = 0.6;
    } else {
      listItem.style.textDecoration = "none";
      listItem.style.opacity = 1;
    }

    if (typeof checkbox_item === "string") {
      const new_task_item = {
        task: checkbox_item,
        is_checked,
      };

      tasks[index] = new_task_item;
    } else {
      const new_task_item = {
        ...tasks[index],
        is_checked,
      };
      tasks[index] = new_task_item;
    }

    window.localStorage.setItem("todo_tasks", JSON.stringify(tasks));
  }
});

// const arry = ["Wash the dish", "Cleanup", "Dispose the trash"];

// const arry1 = [
//   {
//     is_checked: true,
//     task: "Wash the dish",
//   },
//   "Cleanup",
//   "Dispose the trash",
// ];
