async function loadTodos() {

    const response = await fetch("/api/todos");

    const todos = await response.json();

    displayTodos(todos);
}


function displayTodos(todos) {

    const list = document.getElementById("todoList");

    list.innerHTML = "";

    todos.forEach(todo => {

        const li = document.createElement("li");

        li.innerHTML = `
            <span>${todo.title}</span>

            <button onclick="deleteTodo(${todo.id})">
                Delete (CI/CD v2) 
            </button>
        `;

        list.appendChild(li);
    });
}


async function addTodo() {

    const input = document.getElementById("todoInput");

    const title = input.value.trim();

    if (!title) {
        alert("Please enter a task.");
        return;
    }

    await fetch("/api/todos", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            title: title
        })

    });

    input.value = "";

    loadTodos();
}


async function deleteTodo(id) {

    await fetch(`/api/todos/${id}`, {

        method: "DELETE"

    });

    loadTodos();
}


loadTodos();