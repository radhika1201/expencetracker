// Initialize variables
let transactions = JSON.parse(localStorage.getItem('transactions')) || [];
let recurringTransactions = JSON.parse(localStorage.getItem('recurringTransactions')) || [];
let settings = JSON.parse(localStorage.getItem('settings')) || {
    monthlyLimit: 0,
    enableNotifications: true
};
let notifications = JSON.parse(localStorage.getItem('notifications')) || [];
let currentCalendarDate = new Date();
let expenseChart = null;
let incomeExpenseChart = null;
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
let isSignInMode = true;

// DOM Elements
const authOverlay = document.getElementById('authOverlay');
const authCard = document.getElementById('authCard');
const authForm = document.getElementById('authForm');
const authTitle = document.getElementById('authTitle');
const authSubtitle = document.getElementById('authSubtitle');
const authSubmitBtn = document.getElementById('authSubmitBtn');
const authSubmitText = document.getElementById('authSubmitText');
const authToggleLink = document.getElementById('authToggleLink');
const authToggleText = document.getElementById('authToggleText');
const nameFields = document.getElementById('nameFields');
const firstNameInput = document.getElementById('firstName');
const lastNameInput = document.getElementById('lastName');
const authEmailInput = document.getElementById('authEmail');
const authPasswordInput = document.getElementById('authPassword');
const logoutBtn = document.getElementById('logoutBtn');

const transactionForm = document.getElementById('transactionForm');
const descriptionInput = document.getElementById('description');
const amountInput = document.getElementById('amount');
const typeSelect = document.getElementById('type');
const categorySelect = document.getElementById('category');
const transactionList = document.getElementById('transactionList');
const categoryFilter = document.getElementById('categoryFilter');
const sortBy = document.getElementById('sortBy');
const menuToggle = document.getElementById('menuToggle');
const sidebar = document.querySelector('.sidebar');
const notificationBtn = document.getElementById('notificationBtn');
const notificationPanel = document.getElementById('notificationPanel');
const settingsBtn = document.getElementById('settingsBtn');
const settingsModal = document.getElementById('settingsModal');
const isRecurringCheckbox = document.getElementById('isRecurring');
const recurringOptions = document.getElementById('recurringOptions');

// Create sidebar overlay for mobile
const sidebarOverlay = document.createElement('div');
sidebarOverlay.className = 'sidebar-overlay';
document.body.appendChild(sidebarOverlay);

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    // Check authentication status
    checkAuthStatus();
    
    // Authentication event listeners
    authForm.addEventListener('submit', handleAuthSubmit);
    authToggleLink.addEventListener('click', toggleAuthMode);
    logoutBtn.addEventListener('click', handleLogout);
    
    // Only initialize app if user is logged in
    if (currentUser) {
        initializeApp();
    }
});

// Check Authentication Status
function checkAuthStatus() {
    if (currentUser) {
        // User is logged in, hide auth overlay
        authOverlay.classList.add('hidden');
        updateUserProfile();
    } else {
        // User is not logged in, show auth overlay
        authOverlay.classList.remove('hidden');
    }
}

// Initialize App (only when logged in)
function initializeApp() {
    updateDashboard();
    renderTransactions();
    initCharts();
    initNavigation();
    createBackToTopButton();
    initNotifications();
    initSettings();
    initCalendar();
    initRecurring();
    processRecurringTransactions();
    checkMonthlyLimit();
    updateNotificationBadge();
    
    // Event listeners
    transactionForm.addEventListener('submit', addTransaction);
    categoryFilter.addEventListener('change', handleFilter);
    sortBy.addEventListener('change', handleSort);
    menuToggle.addEventListener('click', toggleSidebar);
    isRecurringCheckbox.addEventListener('change', toggleRecurringOptions);
    
    // Chart toggle buttons
    document.querySelectorAll('.chart-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.chart-btn').forEach(b => b.classList.remove('active'));
            e.currentTarget.classList.add('active');
        });
    });
    
    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 768) {
            if (!sidebar.contains(e.target) && !menuToggle.contains(e.target)) {
                sidebar.classList.remove('active');
                sidebarOverlay.classList.remove('active');
            }
        }
    });
    
    // Handle window resize
    window.addEventListener('resize', handleResize);
}

// Toggle Auth Mode (Sign In / Register)
function toggleAuthMode(e) {
    e.preventDefault();
    isSignInMode = !isSignInMode;
    
    if (isSignInMode) {
        // Switch to Sign In
        authTitle.textContent = 'Sign In';
        authSubtitle.textContent = 'Welcome back! Please sign in to continue';
        authSubmitText.textContent = 'Sign In';
        authSubmitBtn.querySelector('i').className = 'fas fa-sign-in-alt';
        authToggleText.innerHTML = 'Don\'t have an account? <a href="#" id="authToggleLink">Register</a>';
        nameFields.style.display = 'none';
        firstNameInput.removeAttribute('required');
        lastNameInput.removeAttribute('required');
    } else {
        // Switch to Register
        authTitle.textContent = 'Register';
        authSubtitle.textContent = 'Create your account to get started';
        authSubmitText.textContent = 'Register';
        authSubmitBtn.querySelector('i').className = 'fas fa-user-plus';
        authToggleText.innerHTML = 'Already have an account? <a href="#" id="authToggleLink">Sign In</a>';
        nameFields.style.display = 'grid';
        firstNameInput.setAttribute('required', 'required');
        lastNameInput.setAttribute('required', 'required');
    }
    
    // Re-attach event listener to new link
    document.getElementById('authToggleLink').addEventListener('click', toggleAuthMode);
    
    // Clear form
    authForm.reset();
}

// Handle Auth Submit (Sign In / Register)
function handleAuthSubmit(e) {
    e.preventDefault();
    
    const email = authEmailInput.value.trim();
    const password = authPasswordInput.value.trim();
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    if (isSignInMode) {
        // Sign In Logic
        handleSignIn(email, password);
    } else {
        // Register Logic
        const firstName = firstNameInput.value.trim();
        const lastName = lastNameInput.value.trim();
        
        if (!firstName || !lastName) {
            showNotification('Please fill in all fields', 'error');
            return;
        }
        
        handleRegister(firstName, lastName, email, password);
    }
}

// Handle Register
function handleRegister(firstName, lastName, email, password) {
    // Get existing users
    let users = JSON.parse(localStorage.getItem('users')) || [];
    
    // Check if user already exists
    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
        showNotification('An account with this email already exists', 'error');
        return;
    }
    
    // Create new user
    const newUser = {
        id: generateId(),
        firstName,
        lastName,
        email,
        password, // In production, this should be hashed
        createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    showNotification('Account created successfully! Please sign in.', 'success');
    
    // Switch to sign in mode
    isSignInMode = true;
    toggleAuthMode({ preventDefault: () => {} });
    authEmailInput.value = email;
}

// Handle Sign In
function handleSignIn(email, password) {
    // Get existing users
    let users = JSON.parse(localStorage.getItem('users')) || [];
    
    // Find user
    const user = users.find(u => u.email === email && u.password === password);
    
    if (!user) {
        showNotification('Invalid email or password', 'error');
        return;
    }
    
    // Set current user
    currentUser = {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email
    };
    
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    // Load user-specific data
    loadUserData();
    
    // Hide auth overlay
    authOverlay.classList.add('hidden');
    
    // Update user profile
    updateUserProfile();
    
    // Initialize app
    initializeApp();
    
    showNotification(`Welcome back, ${currentUser.firstName}!`, 'success');
}

// Handle Logout
function handleLogout() {
    if (confirm('Are you sure you want to logout?')) {
        // Save current user data before logout
        saveUserData();
        
        // Clear current user
        currentUser = null;
        localStorage.removeItem('currentUser');
        
        // Show auth overlay
        authOverlay.classList.remove('hidden');
        
        // Reset form
        authForm.reset();
        isSignInMode = true;
        toggleAuthMode({ preventDefault: () => {} });
        
        showNotification('Logged out successfully', 'success');
        
        // Reload page to reset state
        setTimeout(() => {
            location.reload();
        }, 1000);
    }
}

// Update User Profile Display
function updateUserProfile() {
    if (currentUser) {
        const userName = document.querySelector('.user-name');
        const userEmail = document.querySelector('.user-email');
        
        if (userName) {
            userName.textContent = `${currentUser.firstName} ${currentUser.lastName}`;
        }
        if (userEmail) {
            userEmail.textContent = currentUser.email;
        }
    }
}

// Load User-Specific Data
function loadUserData() {
    if (!currentUser) return;
    
    const userDataKey = `userData_${currentUser.id}`;
    const userData = JSON.parse(localStorage.getItem(userDataKey));
    
    if (userData) {
        transactions = userData.transactions || [];
        recurringTransactions = userData.recurringTransactions || [];
        settings = userData.settings || { monthlyLimit: 0, enableNotifications: true };
        notifications = userData.notifications || [];
    } else {
        // Initialize with empty data for new user
        transactions = [];
        recurringTransactions = [];
        settings = { monthlyLimit: 0, enableNotifications: true };
        notifications = [];
    }
}

// Save User-Specific Data
function saveUserData() {
    if (!currentUser) return;
    
    const userDataKey = `userData_${currentUser.id}`;
    const userData = {
        transactions,
        recurringTransactions,
        settings,
        notifications
    };
    
    localStorage.setItem(userDataKey, JSON.stringify(userData));
}

// Update saveToLocalStorage to use user-specific storage
function saveToLocalStorage() {
    saveUserData();
}

// Add Transaction
function addTransaction(e) {
    e.preventDefault();
    
    const description = descriptionInput.value.trim();
    const amount = parseFloat(amountInput.value);
    const type = typeSelect.value;
    const category = categorySelect.value;
    const isRecurring = isRecurringCheckbox.checked;
    const frequency = document.getElementById('frequency').value;
    
    if (!description || !amount || amount === 0) {
        alert('Please fill in all fields with valid values');
        return;
    }
    
    // Check monthly limit for expenses
    if (type === 'expense' && settings.monthlyLimit > 0) {
        const currentMonthExpenses = getCurrentMonthExpenses();
        const newTotal = currentMonthExpenses + amount;
        
        if (newTotal > settings.monthlyLimit) {
            const exceeded = newTotal - settings.monthlyLimit;
            addNotification(
                `⚠️ Monthly Limit Exceeded!`,
                `You've exceeded your monthly limit by $${exceeded.toFixed(2)}`,
                'warning'
            );
            
            if (!confirm(`Warning: This transaction will exceed your monthly limit by $${exceeded.toFixed(2)}. Continue?`)) {
                return;
            }
        } else if (newTotal > settings.monthlyLimit * 0.8) {
            addNotification(
                `⚠️ Approaching Limit`,
                `You've used ${((newTotal / settings.monthlyLimit) * 100).toFixed(0)}% of your monthly limit`,
                'warning'
            );
        }
    }
    
    const transaction = {
        id: generateId(),
        description,
        amount: type === 'expense' ? -Math.abs(amount) : Math.abs(amount),
        category,
        type,
        date: new Date().toISOString(),
        isRecurring: isRecurring,
        frequency: isRecurring ? frequency : null
    };
    
    // Add to recurring if checked
    if (isRecurring) {
        const recurringTransaction = {
            ...transaction,
            lastProcessed: new Date().toISOString()
        };
        recurringTransactions.push(recurringTransaction);
        saveUserData();
        renderRecurringTransactions();
    }
    
    transactions.unshift(transaction);
    saveToLocalStorage();
    updateDashboard();
    renderTransactions();
    updateCharts();
    renderCalendar();
    
    // Reset form
    transactionForm.reset();
    isRecurringCheckbox.checked = false;
    recurringOptions.style.display = 'none';
    
    // Show success animation
    showNotification('Transaction added successfully!', 'success');
    addNotification('✅ Transaction Added', `${description}: $${Math.abs(amount).toFixed(2)}`, 'success');
}

// Delete Transaction
function deleteTransaction(id) {
    if (confirm('Are you sure you want to delete this transaction?')) {
        transactions = transactions.filter(t => t.id !== id);
        saveToLocalStorage();
        updateDashboard();
        renderTransactions();
        updateCharts();
        renderCalendar();
        showNotification('Transaction deleted successfully!', 'success');
    }
}

// Render Transactions
function renderTransactions(filteredTransactions = null) {
    let transactionsToRender = filteredTransactions || transactions;
    
    // Filter out undefined transactions
    transactionsToRender = transactionsToRender.filter(t => t && t.id && t.description);
    
    if (transactionsToRender.length === 0) {
        transactionList.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-receipt"></i>
                <p>No transactions found</p>
                <span>Add your first transaction to get started</span>
            </div>
        `;
        return;
    }
    
    transactionList.innerHTML = transactionsToRender.map(transaction => {
        const isIncome = transaction.amount > 0;
        const icon = getCategoryIcon(transaction.category);
        const date = formatDate(transaction.date);
        const recurringBadge = transaction.isRecurring ? '<span class="recurring-badge"><i class="fas fa-redo"></i></span>' : '';
        
        return `
            <div class="transaction-item">
                <div class="transaction-icon ${isIncome ? 'income' : 'expense'}">
                    <i class="${icon}"></i>
                </div>
                <div class="transaction-details">
                    <div class="transaction-description">${transaction.description} ${recurringBadge}</div>
                    <div class="transaction-category">${transaction.category}</div>
                </div>
                <div class="transaction-date">${date}</div>
                <div class="transaction-amount ${isIncome ? 'income' : 'expense'}">
                    ${isIncome ? '+' : ''}$${Math.abs(transaction.amount).toFixed(2)}
                </div>
                <button class="delete-btn" onclick="deleteTransaction('${transaction.id}')">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
    }).join('');
}

// Update Dashboard
function updateDashboard() {
    const income = transactions
        .filter(t => t.amount > 0)
        .reduce((sum, t) => sum + t.amount, 0);
    
    const expenses = transactions
        .filter(t => t.amount < 0)
        .reduce((sum, t) => sum + Math.abs(t.amount), 0);
    
    const balance = income - expenses;
    
    document.getElementById('totalBalance').textContent = `$${balance.toFixed(2)}`;
    document.getElementById('totalIncome').textContent = `$${income.toFixed(2)}`;
    document.getElementById('totalExpenses').textContent = `$${expenses.toFixed(2)}`;
}

// Initialize Charts
function initCharts() {
    // Expense Distribution Chart
    const expenseCtx = document.getElementById('expenseChart').getContext('2d');
    expenseChart = new Chart(expenseCtx, {
        type: 'doughnut',
        data: {
            labels: [],
            datasets: [{
                data: [],
                backgroundColor: [
                    '#6366f1',
                    '#ec4899',
                    '#f59e0b',
                    '#10b981',
                    '#3b82f6',
                    '#8b5cf6',
                    '#64748b'
                ],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 15,
                        font: {
                            size: 12,
                            family: 'Inter'
                        }
                    }
                }
            }
        }
    });
    
    // Income vs Expense Chart
    const incomeExpenseCtx = document.getElementById('incomeExpenseChart').getContext('2d');
    incomeExpenseChart = new Chart(incomeExpenseCtx, {
        type: 'bar',
        data: {
            labels: ['Income', 'Expenses'],
            datasets: [{
                label: 'Amount',
                data: [0, 0],
                backgroundColor: [
                    'rgba(16, 185, 129, 0.8)',
                    'rgba(239, 68, 68, 0.8)'
                ],
                borderRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        display: true,
                        color: 'rgba(0, 0, 0, 0.05)'
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
    
    updateCharts();
}

// Update Charts
function updateCharts() {
    // Update Expense Distribution
    const expensesByCategory = {};
    transactions
        .filter(t => t.amount < 0)
        .forEach(t => {
            expensesByCategory[t.category] = (expensesByCategory[t.category] || 0) + Math.abs(t.amount);
        });
    
    expenseChart.data.labels = Object.keys(expensesByCategory);
    expenseChart.data.datasets[0].data = Object.values(expensesByCategory);
    expenseChart.update();
    
    // Update Income vs Expenses
    const income = transactions
        .filter(t => t.amount > 0)
        .reduce((sum, t) => sum + t.amount, 0);
    
    const expenses = transactions
        .filter(t => t.amount < 0)
        .reduce((sum, t) => sum + Math.abs(t.amount), 0);
    
    incomeExpenseChart.data.datasets[0].data = [income, expenses];
    incomeExpenseChart.update();
}

// Filter by Category
function handleFilter(e) {
    const category = e.target.value;
    
    let filtered = transactions.filter(t => t && t.id);
    
    if (category !== 'all') {
        filtered = filtered.filter(t => t.category === category);
    }
    
    renderTransactions(filtered);
}

// Sort Transactions
function handleSort(e) {
    const sortValue = e.target.value;
    let sorted = [...transactions].filter(t => t && t.id);
    
    switch(sortValue) {
        case 'date-desc':
            sorted.sort((a, b) => new Date(b.date) - new Date(a.date));
            break;
        case 'date-asc':
            sorted.sort((a, b) => new Date(a.date) - new Date(b.date));
            break;
        case 'amount-desc':
            sorted.sort((a, b) => Math.abs(b.amount) - Math.abs(a.amount));
            break;
        case 'amount-asc':
            sorted.sort((a, b) => Math.abs(a.amount) - Math.abs(b.amount));
            break;
    }
    
    renderTransactions(sorted);
}

// Toggle Sidebar (Mobile)
function toggleSidebar() {
    sidebar.classList.toggle('active');
    sidebarOverlay.classList.toggle('active');
}

// Close sidebar when clicking overlay
sidebarOverlay.addEventListener('click', () => {
    sidebar.classList.remove('active');
    sidebarOverlay.classList.remove('active');
});

// Initialize Navigation
function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Remove active class from all items
            navItems.forEach(nav => nav.classList.remove('active'));
            
            // Add active class to clicked item
            item.classList.add('active');
            
            // Get target section
            const targetId = item.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                // Smooth scroll to section
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Close sidebar on mobile after navigation
                if (window.innerWidth <= 768) {
                    setTimeout(() => {
                        sidebar.classList.remove('active');
                        sidebarOverlay.classList.remove('active');
                    }, 300);
                }
                
                // Update page title
                const sectionName = item.querySelector('span').textContent;
                document.querySelector('.page-title').textContent = sectionName;
            }
        });
    });
    
    // Highlight active section on scroll
    window.addEventListener('scroll', highlightActiveSection);
}

// Highlight Active Section on Scroll
function highlightActiveSection() {
    const sections = document.querySelectorAll('.section-content');
    const navItems = document.querySelectorAll('.nav-item');
    
    let currentSection = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;
        
        if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === `#${currentSection}`) {
            item.classList.add('active');
            
            // Update page title
            const sectionName = item.querySelector('span').textContent;
            document.querySelector('.page-title').textContent = sectionName;
        }
    });
}

// Create Back to Top Button
function createBackToTopButton() {
    const backToTop = document.createElement('button');
    backToTop.className = 'back-to-top';
    backToTop.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTop.setAttribute('aria-label', 'Back to top');
    document.body.appendChild(backToTop);
    
    // Show/hide button on scroll
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });
    
    // Scroll to top on click
    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Handle Window Resize
function handleResize() {
    // Close sidebar on desktop
    if (window.innerWidth > 768) {
        sidebar.classList.remove('active');
    }
    
    // Update charts on resize
    if (expenseChart && incomeExpenseChart) {
        expenseChart.resize();
        incomeExpenseChart.resize();
    }
}

// Helper Functions
function generateId() {
    return '_' + Math.random().toString(36).substring(2, 9);
}

// Toggle Recurring Options
function toggleRecurringOptions() {
    if (isRecurringCheckbox.checked) {
        recurringOptions.style.display = 'block';
    } else {
        recurringOptions.style.display = 'none';
    }
}

// Get Current Month Expenses
function getCurrentMonthExpenses() {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    
    return transactions
        .filter(t => {
            const transactionDate = new Date(t.date);
            return t.amount < 0 && 
                   transactionDate.getMonth() === currentMonth && 
                   transactionDate.getFullYear() === currentYear;
        })
        .reduce((sum, t) => sum + Math.abs(t.amount), 0);
}

// Add Notification
function addNotification(title, message, type) {
    const notification = {
        id: generateId(),
        title,
        message,
        type,
        date: new Date().toISOString(),
        read: false
    };
    
    notifications.unshift(notification);
    saveUserData();
    updateNotificationBadge();
    renderNotifications();
}

// Initialize Notifications
function initNotifications() {
    const notificationBtn = document.querySelector('.notification-btn');
    const closeNotifications = document.getElementById('closeNotifications');
    
    if (notificationBtn) {
        notificationBtn.addEventListener('click', () => {
            notificationPanel.classList.toggle('active');
            renderNotifications();
        });
    }
    
    if (closeNotifications) {
        closeNotifications.addEventListener('click', () => {
            notificationPanel.classList.remove('active');
        });
    }
    
    renderNotifications();
}

// Update Notification Badge
function updateNotificationBadge() {
    const badge = document.querySelector('.notification-badge');
    const unreadCount = notifications.filter(n => !n.read).length;
    
    if (badge) {
        if (unreadCount > 0) {
            badge.textContent = unreadCount > 9 ? '9+' : unreadCount;
            badge.style.display = 'flex';
        } else {
            badge.style.display = 'none';
        }
    }
}

// Render Notifications
function renderNotifications() {
    const notificationContent = document.getElementById('notificationContent');
    
    if (!notificationContent) return;
    
    if (notifications.length === 0) {
        notificationContent.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-bell"></i>
                <p>No notifications</p>
                <span>You're all caught up!</span>
            </div>
        `;
        return;
    }
    
    notificationContent.innerHTML = notifications.map(notif => `
        <div class="notification-item ${notif.type}">
            <div class="notification-icon">
                <i class="fas ${notif.type === 'success' ? 'fa-check-circle' : notif.type === 'warning' ? 'fa-exclamation-triangle' : 'fa-info-circle'}"></i>
            </div>
            <div class="notification-details">
                <div class="notification-title">${notif.title}</div>
                <div class="notification-message">${notif.message}</div>
                <div class="notification-time">${formatDate(notif.date)}</div>
            </div>
            <button class="notification-close" onclick="deleteNotification('${notif.id}')">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `).join('');
}

// Delete Notification
function deleteNotification(id) {
    notifications = notifications.filter(n => n.id !== id);
    saveUserData();
    updateNotificationBadge();
    renderNotifications();
}

// Initialize Settings
function initSettings() {
    const settingsBtn = document.querySelector('.header-right .notification-btn:last-child');
    const closeSettings = document.getElementById('closeSettings');
    const saveSettingsBtn = document.getElementById('saveSettings');
    const monthlyLimitInput = document.getElementById('monthlyLimit');
    const enableNotificationsCheckbox = document.getElementById('enableNotifications');
    
    // Load saved settings
    if (monthlyLimitInput) {
        monthlyLimitInput.value = settings.monthlyLimit || '';
    }
    if (enableNotificationsCheckbox) {
        enableNotificationsCheckbox.checked = settings.enableNotifications;
    }
    
    // Settings button click - create if doesn't exist
    if (!document.getElementById('settingsBtn')) {
        const settingsBtnEl = document.createElement('button');
        settingsBtnEl.id = 'settingsBtn';
        settingsBtnEl.className = 'notification-btn';
        settingsBtnEl.innerHTML = '<i class="fas fa-cog"></i>';
        document.querySelector('.header-right').appendChild(settingsBtnEl);
        
        settingsBtnEl.addEventListener('click', () => {
            settingsModal.style.display = 'flex';
        });
    }
    
    if (closeSettings) {
        closeSettings.addEventListener('click', () => {
            settingsModal.style.display = 'none';
        });
    }
    
    if (saveSettingsBtn) {
        saveSettingsBtn.addEventListener('click', saveSettings);
    }
    
    // Close modal when clicking outside
    settingsModal.addEventListener('click', (e) => {
        if (e.target === settingsModal) {
            settingsModal.style.display = 'none';
        }
    });
}

// Save Settings
function saveSettings() {
    const monthlyLimitInput = document.getElementById('monthlyLimit');
    const enableNotificationsCheckbox = document.getElementById('enableNotifications');
    
    settings.monthlyLimit = parseFloat(monthlyLimitInput.value) || 0;
    settings.enableNotifications = enableNotificationsCheckbox.checked;
    
    saveUserData();
    
    showNotification('Settings saved successfully!', 'success');
    settingsModal.style.display = 'none';
    
    checkMonthlyLimit();
}

// Check Monthly Limit
function checkMonthlyLimit() {
    if (settings.monthlyLimit <= 0) return;
    
    const currentMonthExpenses = getCurrentMonthExpenses();
    const percentage = (currentMonthExpenses / settings.monthlyLimit) * 100;
    
    if (currentMonthExpenses > settings.monthlyLimit) {
        const exceeded = currentMonthExpenses - settings.monthlyLimit;
        if (settings.enableNotifications) {
            addNotification(
                '🚨 Budget Exceeded!',
                `You've exceeded your monthly limit by $${exceeded.toFixed(2)}`,
                'warning'
            );
        }
    } else if (percentage >= 80) {
        if (settings.enableNotifications) {
            addNotification(
                '⚠️ Budget Warning',
                `You've used ${percentage.toFixed(0)}% of your monthly budget`,
                'warning'
            );
        }
    }
}

// Initialize Calendar
function initCalendar() {
    const prevMonthBtn = document.getElementById('prevMonth');
    const nextMonthBtn = document.getElementById('nextMonth');
    
    if (prevMonthBtn) {
        prevMonthBtn.addEventListener('click', () => {
            currentCalendarDate.setMonth(currentCalendarDate.getMonth() - 1);
            renderCalendar();
        });
    }
    
    if (nextMonthBtn) {
        nextMonthBtn.addEventListener('click', () => {
            currentCalendarDate.setMonth(currentCalendarDate.getMonth() + 1);
            renderCalendar();
        });
    }
    
    renderCalendar();
}

// Render Calendar
function renderCalendar() {
    const calendarContainer = document.getElementById('calendarContainer');
    const calendarMonth = document.getElementById('calendarMonth');
    
    if (!calendarContainer || !calendarMonth) return;
    
    const year = currentCalendarDate.getFullYear();
    const month = currentCalendarDate.getMonth();
    
    // Update month display
    calendarMonth.textContent = currentCalendarDate.toLocaleDateString('en-US', { 
        month: 'long', 
        year: 'numeric' 
    });
    
    // Get first day of month and number of days
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    // Calculate expenses by day
    const expensesByDay = {};
    transactions.forEach(t => {
        if (t.amount < 0) {
            const date = new Date(t.date);
            if (date.getMonth() === month && date.getFullYear() === year) {
                const day = date.getDate();
                expensesByDay[day] = (expensesByDay[day] || 0) + Math.abs(t.amount);
            }
        }
    });
    
    // Build calendar HTML
    let calendarHTML = '<div class="calendar-grid">';
    
    // Day headers
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    dayNames.forEach(day => {
        calendarHTML += `<div class="calendar-day-header">${day}</div>`;
    });
    
    // Empty cells before first day
    for (let i = 0; i < firstDay; i++) {
        calendarHTML += '<div class="calendar-day empty"></div>';
    }
    
    // Days of month
    for (let day = 1; day <= daysInMonth; day++) {
        const expense = expensesByDay[day] || 0;
        const hasExpense = expense > 0;
        const isToday = new Date().getDate() === day && 
                       new Date().getMonth() === month && 
                       new Date().getFullYear() === year;
        
        calendarHTML += `
            <div class="calendar-day ${hasExpense ? 'has-expense' : ''} ${isToday ? 'today' : ''}" 
                 onclick="showDayDetails(${year}, ${month}, ${day})">
                <div class="day-number">${day}</div>
                ${hasExpense ? `<div class="day-expense">$${expense.toFixed(0)}</div>` : ''}
            </div>
        `;
    }
    
    calendarHTML += '</div>';
    calendarContainer.innerHTML = calendarHTML;
}

// Show Day Details
function showDayDetails(year, month, day) {
    const dayDetailsModal = document.getElementById('dayDetailsModal');
    const dayDetailsTitle = document.getElementById('dayDetailsTitle');
    const dayDetailsContent = document.getElementById('dayDetailsContent');
    const closeDayDetails = document.getElementById('closeDayDetails');
    
    if (!dayDetailsModal) return;
    
    const date = new Date(year, month, day);
    const dayTransactions = transactions.filter(t => {
        const tDate = new Date(t.date);
        return tDate.getDate() === day && 
               tDate.getMonth() === month && 
               tDate.getFullYear() === year;
    });
    
    dayDetailsTitle.textContent = date.toLocaleDateString('en-US', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
    
    if (dayTransactions.length === 0) {
        dayDetailsContent.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-receipt"></i>
                <p>No transactions</p>
                <span>No transactions on this day</span>
            </div>
        `;
    } else {
        dayDetailsContent.innerHTML = dayTransactions.map(t => {
            const isIncome = t.amount > 0;
            const icon = getCategoryIcon(t.category);
            
            return `
                <div class="transaction-item">
                    <div class="transaction-icon ${isIncome ? 'income' : 'expense'}">
                        <i class="${icon}"></i>
                    </div>
                    <div class="transaction-details">
                        <div class="transaction-description">${t.description}</div>
                        <div class="transaction-category">${t.category}</div>
                    </div>
                    <div class="transaction-amount ${isIncome ? 'income' : 'expense'}">
                        ${isIncome ? '+' : ''}${Math.abs(t.amount).toFixed(2)}
                    </div>
                </div>
            `;
        }).join('');
    }
    
    dayDetailsModal.style.display = 'flex';
    
    if (closeDayDetails) {
        closeDayDetails.onclick = () => {
            dayDetailsModal.style.display = 'none';
        };
    }
    
    dayDetailsModal.onclick = (e) => {
        if (e.target === dayDetailsModal) {
            dayDetailsModal.style.display = 'none';
        }
    };
}

// Initialize Recurring Transactions
function initRecurring() {
    const addRecurringBtn = document.getElementById('addRecurringBtn');
    
    if (addRecurringBtn) {
        addRecurringBtn.addEventListener('click', () => {
            // Navigate to add transaction section
            document.querySelector('[href="#add-transaction"]').click();
            isRecurringCheckbox.checked = true;
            toggleRecurringOptions();
        });
    }
    
    renderRecurringTransactions();
}

// Render Recurring Transactions
function renderRecurringTransactions() {
    const recurringList = document.getElementById('recurringList');
    
    if (!recurringList) return;
    
    if (recurringTransactions.length === 0) {
        recurringList.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-redo"></i>
                <p>No recurring transactions</p>
                <span>Add recurring expenses like rent or bills</span>
            </div>
        `;
        return;
    }
    
    recurringList.innerHTML = recurringTransactions.map(t => {
        const isIncome = t.amount > 0;
        const icon = getCategoryIcon(t.category);
        const frequencyText = t.frequency.charAt(0).toUpperCase() + t.frequency.slice(1);
        
        return `
            <div class="transaction-item recurring-item">
                <div class="transaction-icon ${isIncome ? 'income' : 'expense'}">
                    <i class="${icon}"></i>
                </div>
                <div class="transaction-details">
                    <div class="transaction-description">
                        ${t.description}
                        <span class="recurring-badge"><i class="fas fa-redo"></i> ${frequencyText}</span>
                    </div>
                    <div class="transaction-category">${t.category}</div>
                </div>
                <div class="transaction-amount ${isIncome ? 'income' : 'expense'}">
                    ${isIncome ? '+' : ''}${Math.abs(t.amount).toFixed(2)}
                </div>
                <button class="delete-btn" onclick="deleteRecurringTransaction('${t.id}')">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
    }).join('');
}

// Process Recurring Transactions
function processRecurringTransactions() {
    const now = new Date();
    
    recurringTransactions.forEach(recurring => {
        const lastProcessed = new Date(recurring.lastProcessed);
        let shouldAdd = false;
        
        switch(recurring.frequency) {
            case 'daily':
                shouldAdd = now.getDate() !== lastProcessed.getDate();
                break;
            case 'weekly':
                const daysDiff = Math.floor((now - lastProcessed) / (1000 * 60 * 60 * 24));
                shouldAdd = daysDiff >= 7;
                break;
            case 'monthly':
                shouldAdd = now.getMonth() !== lastProcessed.getMonth() || 
                           now.getFullYear() !== lastProcessed.getFullYear();
                break;
            case 'yearly':
                shouldAdd = now.getFullYear() !== lastProcessed.getFullYear();
                break;
        }
        
        if (shouldAdd) {
            const newTransaction = {
                id: generateId(),
                description: recurring.description,
                amount: recurring.amount,
                category: recurring.category,
                type: recurring.type,
                date: now.toISOString(),
                isRecurring: true,
                frequency: recurring.frequency
            };
            
            transactions.unshift(newTransaction);
            
            // Update last processed date
            recurring.lastProcessed = now.toISOString();
        }
    });
    
    localStorage.setItem('recurringTransactions', JSON.stringify(recurringTransactions));
    saveToLocalStorage();
}

// Delete Recurring Transaction
function deleteRecurringTransaction(id) {
    if (confirm('Are you sure you want to delete this recurring transaction?')) {
        recurringTransactions = recurringTransactions.filter(t => t.id !== id);
        saveUserData();
        renderRecurringTransactions();
        showNotification('Recurring transaction deleted!', 'success');
    }
}

function saveToLocalStorage() {
    localStorage.setItem('transactions', JSON.stringify(transactions));
}

function formatDate(dateString) {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    
    if (date.toDateString() === today.toDateString()) {
        return 'Today';
    } else if (date.toDateString() === yesterday.toDateString()) {
        return 'Yesterday';
    } else {
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }
}

function getCategoryIcon(category) {
    const icons = {
        'Food': 'fas fa-utensils',
        'Travel': 'fas fa-plane',
        'Shopping': 'fas fa-shopping-bag',
        'Bills': 'fas fa-file-invoice-dollar',
        'Entertainment': 'fas fa-film',
        'Salary': 'fas fa-money-bill-wave',
        'Other': 'fas fa-ellipsis-h'
    };
    return icons[category] || 'fas fa-circle';
}

function showNotification(message, type) {
    // Create notification element
    const notification = document.createElement('div');
    const isMobile = window.innerWidth <= 768;
    notification.style.cssText = `
        position: fixed;
        top: ${isMobile ? '80px' : '100px'};
        right: ${isMobile ? '16px' : '32px'};
        left: ${isMobile ? '16px' : 'auto'};
        background: ${type === 'success' ? '#10b981' : '#ef4444'};
        color: white;
        padding: 16px 24px;
        border-radius: 12px;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
        z-index: 10000;
        animation: slideIn 0.3s ease;
        font-weight: 600;
        font-size: 14px;
        text-align: center;
    `;
    notification.textContent = message;
    
    // Add animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideIn 0.3s ease reverse';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}