// To-Do List Application with Local Storage
// Complete functionality with all features

class TodoApp {
    constructor() {
        this.tasks = [];
        this.currentFilter = 'all';
        this.currentCategory = 'all';
        this.currentSort = 'newest';
        this.searchQuery = '';
        this.editingTaskId = null;
        this.storageKey = 'todoTasks';

        this.initElements();
        this.loadTasks();
        this.render();
        this.attachEventListeners();
    }

    // ===== Initialize DOM Elements =====
    initElements() {
        // Input elements
        this.taskInput = document.getElementById('taskInput');
        this.categorySelect = document.getElementById('categorySelect');
        this.dueDateInput = document.getElementById('dueDateInput');
        this.addBtn = document.getElementById('addBtn');
        this.searchInput = document.getElementById('searchInput');
        this.sortSelect = document.getElementById('sortSelect');

        // Filter & Category buttons
        this.filterBtns = document.querySelectorAll('.filter-btn');
        this.categoryBtns = document.querySelectorAll('.category-btn');

        // Task display
        this.tasksList = document.getElementById('tasksList');
        this.emptyState = document.getElementById('emptyState');

        // Stats
        this.totalTasksEl = document.getElementById('totalTasks');
        this.completedTasksEl = document.getElementById('completedTasks');
        this.pendingTasksEl = document.getElementById('pendingTasks');

        // Modal elements
        this.modal = document.getElementById('taskModal');
        this.closeModalBtn = document.getElementById('closeModal');
        this.modalTitle = document.getElementById('modalTitle');
        this.modalDescription = document.getElementById('modalDescription');
        this.modalPriority = document.getElementById('modalPriority');
        this.modalCategory = document.getElementById('modalCategory');
        this.modalDueDate = document.getElementById('modalDueDate');
        this.saveTaskBtn = document.getElementById('saveTaskBtn');
        this.deleteTaskBtn = document.getElementById('deleteTaskBtn');

        // Action buttons
        this.clearCompletedBtn = document.getElementById('clearCompleted');
        this.exportTasksBtn = document.getElementById('exportTasks');

        // Toast
        this.toast = document.getElementById('toast');
    }

    // ===== Event Listeners =====
    attachEventListeners() {
        // Add task
        this.addBtn.addEventListener('click', () => this.addTask());
        this.taskInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.addTask();
        });

        // Filter buttons
        this.filterBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.filterBtns.forEach(b => b.classList.remove('active'));
                e.target.closest('.filter-btn').classList.add('active');
                this.currentFilter = e.target.closest('.filter-btn').dataset.filter;
                this.render();
            });
        });

        // Category buttons
        this.categoryBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.categoryBtns.forEach(b => b.classList.remove('active'));
                e.target.closest('.category-btn').classList.add('active');
                this.currentCategory = e.target.closest('.category-btn').dataset.category;
                this.render();
            });
        });

        // Search
        this.searchInput.addEventListener('input', (e) => {
            this.searchQuery = e.target.value.toLowerCase();
            this.render();
        });

        // Sort
        this.sortSelect.addEventListener('change', (e) => {
            this.currentSort = e.target.value;
            this.render();
        });

        // Modal
        this.closeModalBtn.addEventListener('click', () => this.closeModal());
        this.modal.addEventListener('click', (e) => {
            if (e.target === this.modal) this.closeModal();
        });
        this.saveTaskBtn.addEventListener('click', () => this.saveEditedTask());
        this.deleteTaskBtn.addEventListener('click', () => this.deleteTask(this.editingTaskId));

        // Action buttons
        this.clearCompletedBtn.addEventListener('click', () => this.clearCompleted());
        this.exportTasksBtn.addEventListener('click', () => this.exportTasks());
    }

    // ===== Task Management =====
    addTask() {
        const title = this.taskInput.value.trim();
        if (!title) {
            this.showToast('Please enter a task title', 'warning');
            return;
        }

        const task = {
            id: Date.now(),
            title,
            description: '',
            category: this.categorySelect.value,
            dueDate: this.dueDateInput.value,
            priority: 'medium',
            completed: false,
            createdAt: new Date().toISOString(),
        };

        this.tasks.unshift(task);
        this.saveTasks();
        this.render();

        // Clear inputs
        this.taskInput.value = '';
        this.dueDateInput.value = '';

        this.showToast('Task added successfully!', 'success');
    }

    deleteTask(id) {
        this.tasks = this.tasks.filter(task => task.id !== id);
        this.saveTasks();
        this.render();
        this.closeModal();
        this.showToast('Task deleted', 'success');
    }

    toggleTask(id) {
        const task = this.tasks.find(t => t.id === id);
        if (task) {
            task.completed = !task.completed;
            this.saveTasks();
            this.render();
        }
    }

    updateTask(id, updates) {
        const task = this.tasks.find(t => t.id === id);
        if (task) {
            Object.assign(task, updates);
            this.saveTasks();
            this.render();
        }
    }

    clearCompleted() {
        const initialCount = this.tasks.length;
        this.tasks = this.tasks.filter(task => !task.completed);
        this.saveTasks();
        this.render();
        this.showToast(`Cleared ${initialCount - this.tasks.length} completed tasks`, 'success');
    }

    // ===== Filtering & Sorting =====
    getFilteredTasks() {
        let filtered = this.tasks;

        // Filter by status
        if (this.currentFilter === 'active') {
            filtered = filtered.filter(t => !t.completed);
        } else if (this.currentFilter === 'completed') {
            filtered = filtered.filter(t => t.completed);
        }

        // Filter by category
        if (this.currentCategory !== 'all') {
            filtered = filtered.filter(t => t.category === this.currentCategory);
        }

        // Search
        if (this.searchQuery) {
            filtered = filtered.filter(t =>
                t.title.toLowerCase().includes(this.searchQuery) ||
                t.description.toLowerCase().includes(this.searchQuery)
            );
        }

        // Sort
        filtered = this.sortTasks(filtered);

        return filtered;
    }

    sortTasks(tasks) {
        const sorted = [...tasks];

        switch (this.currentSort) {
            case 'oldest':
                return sorted.reverse();

            case 'priority':
                const priorityOrder = { high: 0, medium: 1, low: 2 };
                return sorted.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);

            case 'duedate':
                return sorted.sort((a, b) => {
                    if (!a.dueDate) return 1;
                    if (!b.dueDate) return -1;
                    return new Date(a.dueDate) - new Date(b.dueDate);
                });

            case 'alphabetical':
                return sorted.sort((a, b) => a.title.localeCompare(b.title));

            default: // newest
                return sorted;
        }
    }

    // ===== Rendering =====
    render() {
        const filteredTasks = this.getFilteredTasks();

        // Show/hide empty state
        if (filteredTasks.length === 0) {
            this.emptyState.style.display = 'flex';
            this.tasksList.innerHTML = '';
        } else {
            this.emptyState.style.display = 'none';
            this.tasksList.innerHTML = filteredTasks.map(task => this.createTaskElement(task)).join('');

            // Attach task event listeners
            document.querySelectorAll('.task-item').forEach(item => {
                const taskId = parseInt(item.dataset.id);
                const checkbox = item.querySelector('input[type="checkbox"]');
                const editBtn = item.querySelector('.edit-btn');

                checkbox.addEventListener('change', () => this.toggleTask(taskId));
                editBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.openModal(taskId);
                });
            });
        }

        this.updateStats();
    }

    createTaskElement(task) {
        const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && !task.completed;
        const dueDateFormatted = task.dueDate ? this.formatDate(task.dueDate) : '';

        return `
            <li class="task-item ${task.completed ? 'completed' : ''} ${task.priority}-priority" data-id="${task.id}">
                <div class="checkbox-wrapper">
                    <input type="checkbox" ${task.completed ? 'checked' : ''}>
                </div>
                <div class="task-content">
                    <div class="task-header">
                        <h3 class="task-title">${this.escapeHtml(task.title)}</h3>
                        <span class="task-category ${task.category}">${task.category}</span>
                    </div>
                    ${task.description ? `<p class="task-description">${this.escapeHtml(task.description)}</p>` : ''}
                    <div class="task-meta">
                        <span class="task-meta-item">
                            <i class="fas fa-flag"></i> ${task.priority}
                        </span>
                        ${task.dueDate ? `
                            <span class="task-due-date ${isOverdue ? 'overdue' : ''}">
                                <i class="fas fa-calendar"></i> ${dueDateFormatted} ${isOverdue ? '(Overdue)' : ''}
                            </span>
                        ` : ''}
                    </div>
                </div>
                <div class="task-actions">
                    <button class="action-btn edit-btn" title="Edit">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="action-btn delete" title="Delete" onclick="todoApp.deleteTask(${task.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </li>
        `;
    }

    // ===== Modal =====
    openModal(taskId) {
        const task = this.tasks.find(t => t.id === taskId);
        if (!task) return;

        this.editingTaskId = taskId;
        this.modalTitle.value = task.title;
        this.modalDescription.value = task.description;
        this.modalPriority.value = task.priority;
        this.modalCategory.value = task.category;
        this.modalDueDate.value = task.dueDate;

        this.modal.classList.add('show');
    }

    closeModal() {
        this.modal.classList.remove('show');
        this.editingTaskId = null;
    }

    saveEditedTask() {
        this.updateTask(this.editingTaskId, {
            title: this.modalTitle.value,
            description: this.modalDescription.value,
            priority: this.modalPriority.value,
            category: this.modalCategory.value,
            dueDate: this.modalDueDate.value,
        });
        this.closeModal();
        this.showToast('Task updated', 'success');
    }

    // ===== Statistics =====
    updateStats() {
        const total = this.tasks.length;
        const completed = this.tasks.filter(t => t.completed).length;
        const pending = total - completed;

        this.totalTasksEl.textContent = total;
        this.completedTasksEl.textContent = completed;
        this.pendingTasksEl.textContent = pending;
    }

    // ===== Storage =====
    saveTasks() {
        localStorage.setItem(this.storageKey, JSON.stringify(this.tasks));
    }

    loadTasks() {
        const stored = localStorage.getItem(this.storageKey);
        this.tasks = stored ? JSON.parse(stored) : [];
    }

    // ===== Export/Import =====
    exportTasks() {
        if (this.tasks.length === 0) {
            this.showToast('No tasks to export', 'warning');
            return;
        }

        const dataStr = JSON.stringify(this.tasks, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `tasks-${new Date().toISOString().split('T')[0]}.json`;
        link.click();

        this.showToast('Tasks exported successfully', 'success');
    }

    // ===== Utilities =====
    formatDate(dateStr) {
        const date = new Date(dateStr);
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
        });
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    showToast(message, type = 'info') {
        this.toast.textContent = message;
        this.toast.className = `toast ${type} show`;

        setTimeout(() => {
            this.toast.classList.remove('show');
        }, 3000);
    }
}

// Initialize app when DOM is ready
let todoApp;
document.addEventListener('DOMContentLoaded', () => {
    todoApp = new TodoApp();
});
