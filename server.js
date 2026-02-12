document.addEventListener("DOMContentLoaded", () => {
  const STORAGE_KEY = "simple_todos_v1";

  const form = document.getElementById("todoForm");
  const input = document.getElementById("todoInput");
  const listEl = document.getElementById("todoList");
  const countEl = document.getElementById("count");
  const clearBtn = document.getElementById("clearCompleted");
  const filterButtons = Array.from(document.querySelectorAll("[data-filter]"));

  let filter = "all";
  let todos = loadTodos();

  function loadTodos() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const data = raw ? JSON.parse(raw) : [];
      return Array.isArray(data) ? data : [];
    } catch {
      return [];
    }
  }

  function saveTodos() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }

  function id() {
    return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  }

  function addTodo(text) {
    const trimmed = text.trim();
    if (!trimmed) return;
    todos.unshift({ id: id(), text: trimmed, completed: false });
    saveTodos();
    render();
  }

  function toggleTodo(todoId) {
    todos = todos.map(t =>
      t.id === todoId ? { ...t, completed: !t.completed } : t
    );
    saveTodos();
    render();
  }

  function deleteTodo(todoId) {
    todos = todos.filter(t => t.id !== todoId);
    saveTodos();
    render();
  }

  function clearCompleted() {
    todos = todos.filter(t => !t.completed);
    saveTodos();
    render();
  }

  function setFilter(next) {
    filter = next;
    filterButtons.forEach(btn => {
      btn.classList.toggle("active", btn.dataset.filter === filter);
    });
    render();
  }

  function filteredTodos() {
    if (filter === "active") return todos.filter(t => !t.completed);
    if (filter === "completed") return todos.filter(t => t.completed);
    return todos;
  }

  function updateCount() {
    const left = todos.filter(t => !t.completed).length;
    countEl.textContent = `${left} left`;
  }

  function render() {
    listEl.innerHTML = "";
    const visible = filteredTodos();

    if (visible.length === 0) {
      const li = document.createElement("li");
      li.className = "item";
      li.innerHTML = `<span class="text" style="color: var(--muted);">No tasks yet.</span>`;
      listEl.appendChild(li);
      updateCount();
      return;
    }

    visible.forEach(todo => {
      const li = document.createElement("li");
      li.className = `item ${todo.completed ? "completed" : ""}`;

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.className = "check";
      checkbox.checked = todo.completed;
      checkbox.addEventListener("change", () => toggleTodo(todo.id));

      const text = document.createElement("span");
      text.className = "text";
      text.textContent = todo.text;

      const del = document.createElement("button");
      del.className = "delete";
      del.type = "button";
      del.textContent = "Delete";
      del.addEventListener("click", () => deleteTodo(todo.id));

      li.appendChild(checkbox);
      li.appendChild(text);
      li.appendChild(del);
      listEl.appendChild(li);
    });

    updateCount();
  }

  // Events
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    addTodo(input.value);
    input.value = "";
    input.focus();
  });

  clearBtn.addEventListener("click", clearCompleted);

  filterButtons.forEach(btn => {
    btn.addEventListener("click", () => setFilter(btn.dataset.filter));
  });

  // Initial render
  render();
});





















