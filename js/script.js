document.addEventListener("DOMContentLoaded", function () {
  // DOM Elements
  const todoInput = document.getElementById("todoInput");
  const todoDate = document.getElementById("todoDate");
  const addBtn = document.getElementById("addBtn");
  const filterSelect = document.getElementById("filterSelect");
  const filterBtn = document.getElementById("filterBtn");
  const deleteAllBtn = document.getElementById("deleteAllBtn");
  const todoList = document.getElementById("todoList");
  const inputError = document.getElementById("inputError");

  // Set tanggal hari ini
  const today = new Date().toISOString().split("T")[0];
  todoDate.value = today;

  // Load tasks (jika ada)
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  // Render tasks
  function renderTasks() {
    const filterValue = filterSelect.value;
    const filteredTasks = tasks.filter((task) => {
      if (filterValue === "completed") return task.completed;
      if (filterValue === "incomplete") return !task.completed;
      return true;
    });

    if (filteredTasks.length === 0) {
      todoList.innerHTML = '<li class="empty-state">No tasks to display</li>';
      return;
    }

    todoList.innerHTML = "";
    filteredTasks.forEach((task, index) => {
      const li = document.createElement("li");
      li.className = `todo-item ${task.completed ? "completed" : ""}`;

      li.innerHTML = `
                        <div class="todo-item-content">
                            <span class="todo-text">${task.text}</span>
                            <span class="todo-date">Due: ${task.date}</span>
                        </div>
                        <div class="todo-actions">
                            <button class="complete-btn">${
                              task.completed ? "Undo" : "Complete"
                            }</button>
                            <button class="delete-btn">Delete</button>
                        </div>
                    `;

      // Tambah event listeners ke tombol
      const completeBtn = li.querySelector(".complete-btn");
      const deleteBtn = li.querySelector(".delete-btn");

      completeBtn.addEventListener("click", () => toggleComplete(index));
      deleteBtn.addEventListener("click", () => deleteTask(index));

      todoList.appendChild(li);
    });

    // Simpan ke localStorage
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }

  // Tambahkan task baru
  function addTask() {
    const text = todoInput.value.trim();
    const date = todoDate.value;

    if (text === "" || date === "") {
      inputError.style.display = "block";
      return;
    }

    inputError.style.display = "none";

    tasks.push({
      text,
      date,
      completed: false,
    });

    todoInput.value = "";
    todoInput.focus();

    renderTasks();
  }

  // Toggle task completion
  function toggleComplete(index) {
    // Temukan array sebenarnya dalam array tasks
    const filteredValue = filterSelect.value;
    let actualIndex;

    if (filteredValue === "all") {
      actualIndex = index;
    } else {
      const taskText = tasks[index].text;
      actualIndex = tasks.findIndex((t) => t.text === taskText);
    }

    tasks[actualIndex].completed = !tasks[actualIndex].completed;
    renderTasks();
  }

  // Hapus sebuah task
  function deleteTask(index) {
    // Temukan array sebenarnya dalam array tasks
    const filteredValue = filterSelect.value;
    let actualIndex;

    if (filteredValue === "all") {
      actualIndex = index;
    } else {
      const taskText = tasks[index].text;
      actualIndex = tasks.findIndex((t) => t.text === taskText);
    }

    tasks.splice(actualIndex, 1);
    renderTasks();
  }

  // Hapus semua tasks
  function deleteAllTasks() {
    if (confirm("Are you sure you want to delete all tasks?")) {
      tasks = [];
      renderTasks();
    }
  }

  // Event listeners
  addBtn.addEventListener("click", addTask);

  todoInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      addTask();
    }
  });

  filterBtn.addEventListener("click", renderTasks);
  deleteAllBtn.addEventListener("click", deleteAllTasks);

  // Initial render
  renderTasks();
});
