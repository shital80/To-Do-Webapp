function addTask() {
  let input = document.getElementById("taskInput");
  let task = input.value;

  if (task === "") {
    alert("Enter task!");
    return;
  }

  let li = document.createElement("li");
  li.innerHTML = `
    ${task}
    <div>
      <button onclick="editTask(this)">✏️</button>
      <button onclick="deleteTask(this)">❌</button>
    </div>
  `;

  document.getElementById("taskList").appendChild(li);
  input.value = "";
}

function deleteTask(btn) {
  btn.parentElement.parentElement.remove();
}

function editTask(btn) {
  let li = btn.parentElement.parentElement;
  let newTask = prompt("Edit task:", li.firstChild.textContent.trim());
  if (newTask !== null) {
    li.firstChild.textContent = newTask;
  }
}