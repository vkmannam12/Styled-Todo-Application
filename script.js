// Selecting DOM Elements
const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');

// Initial array containing standard sample item data
let todos = [
  { text: "Complete the frontend polishing phase", completed: false },
  { text: "Review alignment and layout structure", completed: true },
  { text: "Test application responsiveness on mobile", completed: false }
];

// Function to render todo items inside the UI card layout container
function renderTodos() {
  // Clear the existing items list
  todoList.innerHTML = '';

  // Loop through task data array elements
  todos.forEach((todo, index) => {
    // 1. Create task item card container element
    const todoCard = document.createElement('div');
    todoCard.className = `todo-item-card ${todo.completed ? 'completed' : ''}`;

    // 2. Create inner content text node structure
    const contentDiv = document.createElement('div');
    contentDiv.className = 'flex-grow-1 pe-3';

    const textSpan = document.createElement('span');
    textSpan.className = 'todo-text-span';
    textSpan.innerText = todo.text;
    
    // Interactive action: clicking text toggles completed status
    textSpan.addEventListener('click', () => toggleTodo(index));

    contentDiv.appendChild(textSpan);
    todoCard.appendChild(contentDiv);

    // 3. Create interactive delete action button elements
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn-custom';
    deleteBtn.innerText = 'Delete';
    
    // Action trigger: click element runs index cleanup mechanics
    deleteBtn.addEventListener('click', () => deleteTodo(index));

    todoCard.appendChild(deleteBtn);

    // 4. Inject compiled card block into general List container element
    todoList.appendChild(todoCard);
  });
}

// Handler logic rule to inject newly typed input data values
todoForm.addEventListener('submit', (e) => {
  e.preventDefault(); // Stop page reload mechanics
  
  const taskText = todoInput.value.trim();
  if (taskText === '') return;

  // Push new task object schema definition parameters
  todos.push({ text: taskText, completed: false });
  
  todoInput.value = ''; // Clean field values up
  renderTodos(); // Refresh state representations UI
});

// Logic method parameters to invert item checked states 
function toggleTodo(index) {
  todos[index].completed = !todos[index].completed;
  renderTodos();
}

// Logic rules to filter/drop matching indices out entirely
function deleteTodo(index) {
  todos.splice(index, 1);
  renderTodos();
}

// Trigger standard compilation tasks on script startup
renderTodos();