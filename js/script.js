// JavaScript untuk keseluruhan proyek

// Array untuk menyimpan semua tugas
let todos = [];
let currentFilter = 'all';

// Elemen-elemen DOM
const todoForm = document.getElementById('todoForm');
const taskInput = document.getElementById('taskInput');
const dateInput = document.getElementById('dateInput');
const taskError = document.getElementById('taskError');
const dateError = document.getElementById('dateError');
const todoList = document.getElementById('todoList');
const filterBtns = document.querySelectorAll('.filter-btn');

// Set tanggal minimum ke hari ini
const today = new Date().toISOString().split('T')[0];
dateInput.setAttribute('min', today);

// Event listener untuk form submit
todoForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Validasi input
    let isValid = true;
    
    // Reset error messages
    taskError.classList.remove('show');
    dateError.classList.remove('show');
    
    // Validasi nama tugas
    if (taskInput.value.trim() === '') {
        taskError.classList.add('show');
        isValid = false;
    }
    
    // Validasi tanggal
    if (dateInput.value === '') {
        dateError.classList.add('show');
        isValid = false;
    }
    
    // Jika valid, tambahkan tugas
    if (isValid) {
        addTodo();
    }
});

// Fungsi untuk menambah tugas baru
function addTodo() {
    const todo = {
        id: Date.now(),
        task: taskInput.value.trim(),
        date: dateInput.value,
        completed: false
    };
    
    todos.push(todo);
    
    // Reset form
    taskInput.value = '';
    dateInput.value = '';
    
    // Render ulang list
    renderTodos();
}

// Fungsi untuk render daftar tugas
function renderTodos() {
    // Filter tugas berdasarkan filter yang aktif
    let filteredTodos = todos;
    
    if (currentFilter === 'active') {
        filteredTodos = todos.filter(todo => !todo.completed);
    } else if (currentFilter === 'completed') {
        filteredTodos = todos.filter(todo => todo.completed);
    }
    
    // Kosongkan list
    todoList.innerHTML = '';
    
    // Jika tidak ada tugas, tampilkan empty state
    if (filteredTodos.length === 0) {
        todoList.innerHTML = `
            <div class="empty-state">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
                </svg>
                <p>${currentFilter === 'all' ? 'Belum ada tugas. Mulai tambahkan tugas Anda!' : 
                    currentFilter === 'active' ? 'Tidak ada tugas aktif.' : 
                    'Tidak ada tugas yang selesai.'}</p>
            </div>
        `;
        return;
    }
    
    // Render setiap tugas
    filteredTodos.forEach(todo => {
        const li = document.createElement('li');
        li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
        li.innerHTML = `
            <input type="checkbox" class="checkbox" ${todo.completed ? 'checked' : ''} 
                   onchange="toggleTodo(${todo.id})">
            <div class="todo-content">
                <h3>${todo.task}</h3>
                <p>📅 ${formatDate(todo.date)}</p>
            </div>
            <div class="todo-actions">
                <button class="delete-btn" onclick="deleteTodo(${todo.id})">Hapus</button>
            </div>
        `;
        todoList.appendChild(li);
    });
}

// Fungsi untuk format tanggal
function formatDate(dateString) {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const date = new Date(dateString + 'T00:00:00');
    return date.toLocaleDateString('id-ID', options);
}

// Fungsi untuk toggle status completed
function toggleTodo(id) {
    const todo = todos.find(t => t.id === id);
    if (todo) {
        todo.completed = !todo.completed;
        renderTodos();
    }
}

// Fungsi untuk menghapus tugas
function deleteTodo(id) {
    if (confirm('Apakah Anda yakin ingin menghapus tugas ini?')) {
        todos = todos.filter(t => t.id !== id);
        renderTodos();
    }
}

// Event listener untuk filter buttons
filterBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        // Remove active class dari semua button
        filterBtns.forEach(b => b.classList.remove('active'));
        
        // Add active class ke button yang diklik
        this.classList.add('active');
        
        // Set filter yang aktif
        currentFilter = this.dataset.filter;
        
        // Render ulang todos
        renderTodos();
    });
});

// Initial render
renderTodos();
