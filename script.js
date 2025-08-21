// Interactive Class Homework Tracker - Enhanced with Zanzi features + PWA Support
(function() {
    'use strict';

    // Register Service Worker for PWA functionality
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', function() {
            navigator.serviceWorker.register('./sw.js')
                .then(function(registration) {
                    console.log('ServiceWorker registration successful');
                })
                .catch(function(err) {
                    console.log('ServiceWorker registration failed: ', err);
                });
        });
    }

    // PWA Install Banner
    let deferredPrompt;
    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        deferredPrompt = e;
        showInstallBanner();
    });

    function showInstallBanner() {
        const banner = document.createElement('div');
        banner.className = 'install-banner';
        banner.innerHTML = `
            <div class="install-content">
                <span>📱 Install Homework Tracker as an app!</span>
                <button id="install-btn" class="install-btn">Install</button>
                <button id="dismiss-btn" class="dismiss-btn">×</button>
            </div>
        `;
        document.body.appendChild(banner);

        document.getElementById('install-btn').addEventListener('click', async () => {
            if (deferredPrompt) {
                deferredPrompt.prompt();
                const { outcome } = await deferredPrompt.userChoice;
                console.log(`User response to the install prompt: ${outcome}`);
                deferredPrompt = null;
            }
            banner.remove();
        });

        document.getElementById('dismiss-btn').addEventListener('click', () => {
            banner.remove();
        });

        // Auto-hide after 10 seconds
        setTimeout(() => {
            if (document.body.contains(banner)) {
                banner.remove();
            }
        }, 10000);
    }

    // Cross-browser utility functions (adapted from Zanzi)
    const utils = {
        addEvent: function(element, event, handler) {
            if (element.addEventListener) {
                element.addEventListener(event, handler, false);
            } else if (element.attachEvent) {
                element.attachEvent('on' + event, handler);
            }
        },

        addClass: function(element, className) {
            if (element.classList) {
                element.classList.add(className);
            } else {
                element.className += ' ' + className;
            }
        },

        removeClass: function(element, className) {
            if (element.classList) {
                element.classList.remove(className);
            } else {
                element.className = element.className.replace(new RegExp('\\b' + className + '\\b', 'g'), '');
            }
        }
    };

    // Data storage
    let subjects = JSON.parse(localStorage.getItem('homework-subjects')) || [];
    let allTasks = JSON.parse(localStorage.getItem('homework-tasks')) || [];

    // DOM elements
    const quickAddForm = document.getElementById('quick-add-form');
    const quickTaskInput = document.getElementById('quick-task-input');
    const quickDueDate = document.getElementById('quick-due-date');
    const quickPriority = document.getElementById('quick-priority');
    
    const subjectForm = document.getElementById('subject-form');
    const subjectInput = document.getElementById('subject-input');
    const subjectsContainer = document.getElementById('subjects-container');
    
    const searchInput = document.getElementById('search-input');
    const statusFilter = document.getElementById('status-filter');
    const priorityFilter = document.getElementById('priority-filter');
    const allTasksContainer = document.getElementById('all-tasks-container');

    // Initialize app
    function init() {
        setupEventListeners();
        loadSavedTheme();
        updateAllDisplays();
        console.log('Interactive Homework Tracker initialized');
    }

    function setupEventListeners() {
        // Quick add form
        utils.addEvent(quickAddForm, 'submit', function(e) {
            e.preventDefault();
            addQuickTask();
        });

        // Subject form
        utils.addEvent(subjectForm, 'submit', function(e) {
            e.preventDefault();
            addSubject();
        });

        // Filter and search
        utils.addEvent(searchInput, 'input', filterAndDisplayTasks);
        utils.addEvent(statusFilter, 'change', filterAndDisplayTasks);
        utils.addEvent(priorityFilter, 'change', filterAndDisplayTasks);
        
        // Theme toggle
        const themeToggle = document.getElementById('theme-toggle');
        utils.addEvent(themeToggle, 'click', toggleTheme);
        
        // Clear tasks buttons
        const clearCompletedBtn = document.getElementById('clear-completed-btn');
        const clearAllBtn = document.getElementById('clear-all-btn');
        utils.addEvent(clearCompletedBtn, 'click', clearCompletedTasks);
        utils.addEvent(clearAllBtn, 'click', clearAllTasks);
    }

    function addQuickTask() {
        const description = quickTaskInput.value.trim();
        const dueDate = quickDueDate.value;
        const priority = quickPriority.value;

        if (description && dueDate) {
            const task = {
                id: Date.now(),
                description: description,
                dueDate: dueDate,
                priority: priority,
                status: 'pending',
                createdDate: new Date().toISOString(),
                subjectId: null,
                subjectName: 'General'
            };

            allTasks.push(task);
            saveData();
            updateAllDisplays();
            
            quickTaskInput.value = '';
            quickDueDate.value = '';
            showLoading(quickAddForm.querySelector('button[type="submit"]'));
        }
    }

    function addSubject() {
        const name = subjectInput.value.trim();
        if (name) {
            const subject = {
                id: Date.now(),
                name: name,
                assignments: []
            };
            subjects.push(subject);
            saveData();
            updateSubjectsDisplay();
            subjectInput.value = '';
        }
    }

    function addAssignment(event, subjectId) {
        event.preventDefault();
        const input = event.target.querySelector('input[type="text"]');
        const dueDateInput = event.target.querySelector('input[type="date"]');
        const prioritySelect = event.target.querySelector('select');
        
        const description = input.value.trim();
        const dueDate = dueDateInput.value;
        const priority = prioritySelect.value;

        if (description && dueDate) {
            const subject = subjects.find(s => s.id === subjectId);
            const assignment = {
                id: Date.now(),
                description: description,
                dueDate: dueDate,
                priority: priority,
                status: 'pending',
                createdDate: new Date().toISOString(),
                subjectId: subjectId,
                subjectName: subject.name
            };

            subject.assignments.push(assignment);
            allTasks.push(assignment);
            saveData();
            updateSubjectsDisplay();
            updateAllDisplays();

            input.value = '';
            dueDateInput.value = '';
        }
    }

    function updateTaskStatus(taskId, newStatus) {
        // Update in allTasks
        const task = allTasks.find(t => t.id === taskId);
        if (task) {
            task.status = newStatus;
            
            // Update in subject assignments if applicable
            if (task.subjectId) {
                const subject = subjects.find(s => s.id === task.subjectId);
                if (subject) {
                    const assignment = subject.assignments.find(a => a.id === taskId);
                    if (assignment) {
                        assignment.status = newStatus;
                    }
                }
            }
            
            saveData();
            updateAllDisplays();
            updateSubjectsDisplay();
        }
    }

    function deleteTask(taskId) {
        // Remove from allTasks
        allTasks = allTasks.filter(t => t.id !== taskId);
        
        // Remove from subject assignments
        subjects.forEach(subject => {
            subject.assignments = subject.assignments.filter(a => a.id !== taskId);
        });
        
        saveData();
        updateAllDisplays();
        updateSubjectsDisplay();
    }

    function deleteSubject(subjectId) {
        if (confirm('Are you sure you want to delete this subject and all its assignments?')) {
            // Remove all tasks associated with this subject
            allTasks = allTasks.filter(task => task.subjectId !== subjectId);
            
            // Remove the subject
            subjects = subjects.filter(subject => subject.id !== subjectId);
            
            saveData();
            updateAllDisplays();
            updateSubjectsDisplay();
        }
    }

    function updateSubjectsDisplay() {
        subjectsContainer.innerHTML = '';
        subjects.forEach(subject => {
            const subjectDiv = document.createElement('div');
            subjectDiv.className = 'subject-container';
            subjectDiv.innerHTML = `
                <div class="subject-header">
                    <h3>${subject.name}</h3>
                    <div class="subject-controls">
                        <button class="clear-subject-btn" onclick="clearSubjectTasks(${subject.id})" title="Clear all tasks from this subject">Clear Tasks</button>
                        <button class="delete-subject-btn" onclick="deleteSubject(${subject.id})" title="Delete this subject and all its tasks">Delete Subject</button>
                    </div>
                </div>
                <form class="assignment-form" onsubmit="addAssignment(event, ${subject.id})">
                    <input type="text" placeholder="Assignment description..." required>
                    <input type="date" required>
                    <select>
                        <option value="low">Low</option>
                        <option value="medium" selected>Medium</option>
                        <option value="high">High</option>
                    </select>
                    <button type="submit">Add Assignment</button>
                </form>
                <div class="assignments-list">
                    ${subject.assignments.map(assignment => createTaskHTML(assignment)).join('')}
                </div>
            `;
            subjectsContainer.appendChild(subjectDiv);
        });
    }

    function filterAndDisplayTasks() {
        const searchTerm = searchInput.value.toLowerCase();
        const statusFilter_value = statusFilter.value;
        const priorityFilter_value = priorityFilter.value;

        let filteredTasks = allTasks.filter(task => {
            const matchesSearch = task.description.toLowerCase().includes(searchTerm) || 
                                task.subjectName.toLowerCase().includes(searchTerm);
            const matchesStatus = statusFilter_value === 'all' || task.status === statusFilter_value;
            const matchesPriority = priorityFilter_value === 'all' || task.priority === priorityFilter_value;
            
            return matchesSearch && matchesStatus && matchesPriority;
        });

        displayFilteredTasks(filteredTasks);
    }

    function displayFilteredTasks(tasks) {
        allTasksContainer.innerHTML = '';
        if (tasks.length === 0) {
            allTasksContainer.innerHTML = '<p class="no-tasks">No tasks found matching your criteria.</p>';
            return;
        }

        tasks.forEach(task => {
            const taskDiv = document.createElement('div');
            taskDiv.className = 'task-item';
            taskDiv.innerHTML = createTaskHTML(task);
            allTasksContainer.appendChild(taskDiv);
        });
    }

    function createTaskHTML(task) {
        const isOverdue = new Date(task.dueDate) < new Date() && task.status !== 'completed';
        const priorityClass = `priority-${task.priority}`;
        const statusClass = `status-${task.status}`;
        const overdueClass = isOverdue ? 'overdue' : '';

        return `
            <div class="task-card ${priorityClass} ${statusClass} ${overdueClass}">
                <div class="task-content">
                    <h4>${task.description}</h4>
                    <div class="task-meta">
                        <span class="subject-tag">${task.subjectName}</span>
                        <span class="due-date">Due: ${new Date(task.dueDate).toLocaleDateString()}</span>
                        <span class="priority-badge priority-${task.priority}">${task.priority.toUpperCase()}</span>
                    </div>
                </div>
                <div class="task-actions">
                    <select onchange="updateTaskStatus(${task.id}, this.value)" class="status-select">
                        <option value="pending" ${task.status === 'pending' ? 'selected' : ''}>Pending</option>
                        <option value="in-progress" ${task.status === 'in-progress' ? 'selected' : ''}>In Progress</option>
                        <option value="completed" ${task.status === 'completed' ? 'selected' : ''}>Completed</option>
                    </select>
                    <button class="delete-btn" onclick="deleteTask(${task.id})">Delete</button>
                </div>
            </div>
        `;
    }

    function updateStats() {
        const totalTasks = allTasks.length;
        const completedTasks = allTasks.filter(t => t.status === 'completed').length;
        const progressTasks = allTasks.filter(t => t.status === 'in-progress').length;
        const overdueTasks = allTasks.filter(t => 
            new Date(t.dueDate) < new Date() && t.status !== 'completed'
        ).length;

        document.getElementById('total-tasks').textContent = totalTasks;
        document.getElementById('completed-tasks').textContent = completedTasks;
        document.getElementById('progress-tasks').textContent = progressTasks;
        document.getElementById('overdue-tasks').textContent = overdueTasks;
    }

    function updateAllDisplays() {
        updateStats();
        updateSubjectsDisplay();
        filterAndDisplayTasks();
    }

    function saveData() {
        localStorage.setItem('homework-subjects', JSON.stringify(subjects));
        localStorage.setItem('homework-tasks', JSON.stringify(allTasks));
    }

    // Alert system (adapted from Zanzi)
    function showAlert(message, type) {
        type = type || 'info';
        const container = document.getElementById('alert-container') || document.body;
        const alert = document.createElement('div');
        alert.className = `alert alert-${type}`;
        alert.innerHTML = `
            <span>${message}</span>
            <button class="alert-close" onclick="this.parentElement.remove()">×</button>
        `;
        container.appendChild(alert);

        setTimeout(() => {
            if (alert.parentNode) {
                alert.style.opacity = '0';
                setTimeout(() => {
                    if (alert.parentNode) {
                        alert.parentNode.removeChild(alert);
                    }
                }, 150);
            }
        }, 5000);
    }

    function showLoading(button) {
        if (!button) return;
        button.disabled = true;
        const originalText = button.textContent;
        button.textContent = 'Loading...';
        
        setTimeout(() => {
            button.disabled = false;
            button.textContent = originalText;
        }, 1000);
    }

    // Clear tasks functions
    function clearCompletedTasks() {
        const completedCount = allTasks.filter(task => task.status === 'completed').length;
        
        if (completedCount === 0) {
            return;
        }

        if (confirm(`Are you sure you want to clear ${completedCount} completed task(s)?`)) {
            // Remove completed tasks from allTasks
            allTasks = allTasks.filter(task => task.status !== 'completed');
            
            // Remove completed assignments from subjects
            subjects.forEach(subject => {
                subject.assignments = subject.assignments.filter(assignment => assignment.status !== 'completed');
            });
            
            saveData();
            updateAllDisplays();
        }
    }

    function clearAllTasks() {
        if (allTasks.length === 0) {
            return;
        }

        const totalCount = allTasks.length;
        
        if (confirm(`⚠️ WARNING: This will delete ALL ${totalCount} tasks and assignments permanently. This action cannot be undone. Are you sure?`)) {
            // Show additional confirmation for safety
            if (confirm('This is your final confirmation. Click OK to permanently delete ALL tasks.')) {
                // Clear all tasks
                allTasks = [];
                
                // Clear all assignments from subjects but keep subjects
                subjects.forEach(subject => {
                    subject.assignments = [];
                });
                
                saveData();
                updateAllDisplays();
            }
        }
    }

    function clearSubjectTasks(subjectId) {
        const subject = subjects.find(s => s.id === subjectId);
        if (!subject) return;

        const subjectTaskCount = subject.assignments.length;
        
        if (subjectTaskCount === 0) {
            return;
        }

        if (confirm(`Are you sure you want to clear all ${subjectTaskCount} task(s) from ${subject.name}?`)) {
            // Remove all tasks for this subject from allTasks
            allTasks = allTasks.filter(task => task.subjectId !== subjectId);
            
            // Clear assignments from the subject
            subject.assignments = [];
            
            saveData();
            updateAllDisplays();
        }
    }

    // Theme functions (adapted from Zanzi)
    function toggleTheme() {
        const body = document.body;
        if (body.classList) {
            body.classList.toggle('dark-theme');
        } else {
            const className = body.className;
            if (className.indexOf('dark-theme') >= 0) {
                body.className = className.replace('dark-theme', '');
            } else {
                body.className += ' dark-theme';
            }
        }

        // Update theme icon
        const themeIcon = document.querySelector('.theme-icon');
        const isDark = body.className.indexOf('dark-theme') >= 0;
        themeIcon.textContent = isDark ? '☀️' : '🌙';

        // Save theme preference
        if (typeof Storage !== 'undefined') {
            localStorage.setItem('homework-theme', isDark ? 'dark' : 'light');
        }
    }

    function loadSavedTheme() {
        if (typeof Storage !== 'undefined') {
            const savedTheme = localStorage.getItem('homework-theme');
            const themeIcon = document.querySelector('.theme-icon');
            
            if (savedTheme === 'dark') {
                if (document.body.classList) {
                    document.body.classList.add('dark-theme');
                } else {
                    document.body.className += ' dark-theme';
                }
                themeIcon.textContent = '☀️';
            } else {
                themeIcon.textContent = '🌙';
            }
        }
    }

    // Global functions for onclick handlers
    window.addAssignment = addAssignment;
    window.updateTaskStatus = updateTaskStatus;
    window.deleteTask = deleteTask;
    window.deleteSubject = deleteSubject;
    window.clearSubjectTasks = clearSubjectTasks;

    // Initialize when DOM is ready
    if (document.readyState !== 'loading') {
        init();
    } else {
        document.addEventListener('DOMContentLoaded', init);
    }

})();
