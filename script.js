const input = document.getElementById('todo-input');
const add = document.getElementById('add-btn');
const list = document.getElementById('todo-list');

const todos = JSON.parse(localStorage.getItem('todos')) || [];

function saveTodo() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

function createTodoElement(todo,index) {
    const li = document.createElement('li');
    
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = !!todo.completed;

    checkbox.addEventListener('change', () => {
        todo.completed = checkbox.checked;
        span.style.textDecoration = todo.completed ? 'line-through' : 'none'; 
        saveTodo();
    });
    const span = document.createElement('span');
    span.textContent = todo.text;
    span.style.margin = '0 10px';
    if (todo.completed) {
        span.style.textDecoration = 'line-through';
    }   
    li.addEventListener('dblclick', () => {
        const newText = prompt('Edit todo:', todo.text);
        if (newText !== null && newText.trim() !== '') {
            todo.text = newText.trim();
            span.textContent = todo.text;
            saveTodo();
        }
    });
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.addEventListener('click', () => {
        todos.splice(index, 1);
        saveTodo();
        renderTodos();
    });
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);
    return li;
}
  

function renderTodos() {
    list.innerHTML = '';
    todos.forEach((todo, index) => {
        const li = createTodoElement(todo,index);
        list.appendChild(li);
    });
}

function addTodo() {
    const text = input.value.trim();    
    if (text !== '') {
        const todo = { text, completed: false };
        todos.push(todo);
        saveTodo();
        renderTodos();
        input.value = '';
    }
}
add.addEventListener('click', addTodo);
input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        addTodo();
    }
});
renderTodos();

// hide the load screen once the list has rendered
const loadScreen = document.getElementById('load-screen');
if (loadScreen) {
    setTimeout(() => {
        loadScreen.classList.add('is-hidden');
        loadScreen.addEventListener('transitionend', () => loadScreen.remove(), { once: true });
    }, 600); // minimum time the loader stays visible, in ms — tweak or remove
}