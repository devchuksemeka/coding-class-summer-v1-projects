const form = document.getElementById("taskForm");
const taskListContainer = document.getElementById("taskListContainer");

const todo_tasks = window.localStorage.getItem("todo_tasks");
// todo_tasks = '[]'
let tasks = []; // typeof Array
if (todo_tasks) {
  tasks = JSON.parse(todo_tasks);
}

prepareTaskList();
//
// Assessment
// Read more on Array functions (push(), pop(), splice(), split() - etc)
// Read more on Array Indexes
// What is Localstorage and How to store data in the localstorage
// What is function and how to create a function in javascript
// Read more on javascrip objects and how to manipulate objects in javascripts (eg - access a value, change a value)
// Read more on using objects in Javascript Array

form.addEventListener("submit", (event) => {
  event.preventDefault();

  // form data
  const form_data = new FormData(event.target);

  const new_task = form_data.get("task");
  const is_task_checked = form_data.getAll("is_task_checked");

  console.log(
    JSON.stringify(
      {
        is_task_checked,
      },
      null,
      2,
    ),
  );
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
    const task = tasks[index];
    taskHTMLContent = `${taskHTMLContent}
      <li class="task-list-item" id="taskListItem-${index}">
        <div>
          <input 
            id="task-checkbox-${index}"
            type="checkbox"
            name="is_task_checked"
          />
        </div>
        <div>${task}</div>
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
    const checkbox_text = tasks[index];

    const listItem = document.getElementById(`taskListItem-${index}`);

    if (is_checked) {
      listItem.style.textDecoration = "line-through";
    } else {
      listItem.style.textDecoration = "none";
    }

    // console.log("This is the index", index);
    console.log(
      "The task: " + checkbox_text + " checked value is: " + is_checked,
    );
  }
});
