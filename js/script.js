/// Temporary storage for todo items
let todos = [];

function validateForm() {
    /// Get input values
    const todo = document.getElementById('todo-input').value;
    const date = document.getElementById('todo-date').value;

    // Validate input todo and date
    if (todo === '' || date === '') {
        alert('Please fill in both the todo item and the due date.');
    } else {
        addTodo(todo, date);

        // Clear input fields after adding todo
        document.getElementById('todo-input').value = '';
        document.getElementById('todo-date').value = '';
    }
}

/// Function to add a new todo item
function addTodo(todo, date) {
    /// Create a new todo item object
    const todoItem = {
        task: todo,
        date: date,
    }

    /// Add the new todo item to the todos array
    todos.push(todoItem);
    renderTodos();
}

/// Function to render todo items to the DOM
function renderTodos(filteredList = null) {
    const todoList = document.getElementById('todo-list');

    // Clear existing list
    todoList.innerHTML = '';

    // Decide what to render (filtered list or full list)
    const list = filteredList || todos;

    if (list.length === 0) {
        todoList.innerHTML = `<li>No todos available</li>`;
        return;
    }

    // Render each todo item
    list.forEach((todo, _) => {
        todoList.innerHTML += `
        <li>
            <p class="text-2xl">${todo.task} 
                <span class="text-sm text-gray-500">(${todo.date})</span>
            </p>
            <hr />
        </li>`;
    });
}

/// Function to clear all todo items
function clearTodos() {
    todos = [];
    renderTodos();
}

/// Function to filter todo items by date
function filter() {
    const filterDate = prompt("Enter date to filter (YYYY-MM-DD):");

    // If user cancels or empty → show all todos
    if (!filterDate) {
        renderTodos();
        return;
    }

    const filtered = todos.filter(t => t.date === filterDate);

    if (filtered.length === 0) {
        alert("No todos found for that date.");
    }

    renderTodos(filtered);
}
