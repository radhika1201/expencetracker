# 💰 Advanced Expense Tracker Dashboard

A modern, professional expense tracking web application built with vanilla HTML, CSS, and JavaScript. Features a clean SaaS-style dashboard UI with real-time charts and analytics.

![Expense Tracker Dashboard](https://img.shields.io/badge/Status-Production%20Ready-success)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

## ✨ Features

### 🔐 Authentication System
- **User Registration**: Create account with first name, last name, email, and password
- **Secure Login**: Email and password validation
- **User Sessions**: Persistent login state across browser sessions
- **User-Specific Data**: Each user has their own transactions, settings, and notifications
- **Logout Functionality**: Secure logout with data preservation
- **Modern Auth UI**: Beautiful gradient background with glassmorphism card design

### 📊 Dashboard Overview
- **Summary Cards**: Display total balance, income, and expenses with trend indicators
- **Real-time Updates**: All metrics update instantly when transactions are added/removed
- **Modern Card Design**: Soft shadows, rounded corners, and smooth hover effects

### 💳 Transaction Management
- **Add Transactions**: Easy-to-use form with description, amount, type, and category
- **Transaction History**: Scrollable list showing all transactions with details
- **Delete Transactions**: Remove unwanted transactions with confirmation
- **Visual Indicators**: Income in green, expenses in red with appropriate icons
- **Recurring Transactions**: Set up recurring expenses like rent, bills, or subscriptions (daily, weekly, monthly, yearly)
- **Recurring Badge**: Visual indicator for recurring transactions

### 📈 Charts & Analytics
- **Pie Chart**: Expense distribution by category
- **Bar Chart**: Income vs Expenses comparison
- **Interactive Charts**: Built with Chart.js for smooth animations
- **Real-time Updates**: Charts update automatically with new data

### 🔍 Filter & Sort
- **Category Filter**: Filter transactions by specific categories
- **Advanced Sorting**: Sort by date (newest/oldest) or amount (highest/lowest)
- **Instant Results**: Real-time filtering

### 💰 Budget Management
- **Monthly Expense Limit**: Set a custom monthly budget in settings
- **Budget Warnings**: Get notified when reaching 80% of your limit
- **Exceeded Alerts**: Confirmation prompt when exceeding your budget
- **Real-time Tracking**: Monitor spending against your limit

### 🔔 Notifications System
- **Notification Panel**: Sliding panel with all alerts and updates
- **Budget Alerts**: Warnings for approaching or exceeding limits
- **Transaction Confirmations**: Success notifications for actions
- **Unread Badge**: Visual indicator for new notifications
- **Notification History**: View all past notifications

### 📅 Calendar View
- **Monthly Calendar**: Visual calendar grid showing expenses by day
- **Expense Indicators**: Days with expenses highlighted with amounts
- **Day Details**: Click any day to see all transactions
- **Month Navigation**: Browse through different months
- **Today Highlight**: Current day clearly marked

### ⚙️ Settings
- **Monthly Limit**: Set and update your expense limit
- **Notification Preferences**: Enable/disable notifications
- **Persistent Settings**: Settings saved in localStorage

### 💾 Data Persistence
- **Local Storage**: All data saved automatically in browser
- **Persistent Data**: Transactions, settings, and notifications remain after page refresh
- **No Backend Required**: Fully client-side application

### 🎨 Modern UI/UX
- **SaaS Dashboard Design**: Professional, clean interface
- **Fully Responsive**: Optimized for desktop, tablet, and mobile devices
- **Smooth Navigation**: Easy same-page navigation with active section highlighting
- **Back to Top Button**: Quick navigation for long pages
- **Mobile Sidebar**: Collapsible sidebar with overlay for mobile
- **Smooth Animations**: Hover effects, transitions, and micro-interactions
- **Custom Scrollbars**: Styled scrollbars for better aesthetics
- **Inter Font**: Modern, professional typography

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No installation or build process required!

### First Time Setup

1. **Open the Application**
   - Open `index.html` in your web browser
   - You'll see the authentication screen

2. **Create an Account**
   - Click "Register" link
   - Enter your first name, last name, email, and password
   - Click "Register" button
   - Your account is created and stored locally

3. **Sign In**
   - Enter your email and password
   - Click "Sign In" button
   - You'll be taken to your personal dashboard

4. **Start Tracking**
   - Add your first transaction
   - Set your monthly budget in settings
   - Explore all features!

### Installation

1. **Download the files**
   ```
   expense-tracker/
   ├── index.html
   ├── style.css
   ├── script.js
   └── README.md
   ```

2. **Open in browser**
   - Simply open `index.html` in your web browser
   - Or use a local server (recommended):
     ```bash
     # Using Python
     python -m http.server 8000
     
     # Using Node.js
     npx serve
     ```

3. **Start tracking!**
   - The app comes with sample data for demonstration
   - Add your own transactions to get started

## 📖 How to Use

### Authentication

1. **Register a New Account**
   - Click "Register" on the sign-in screen
   - Fill in your first name, last name, email, and password
   - Click "Register" button
   - Switch back to sign in

2. **Sign In**
   - Enter your registered email and password
   - Click "Sign In" button
   - Access your personal dashboard

3. **Logout**
   - Click the "Logout" button in the header
   - Your data is saved automatically
   - You'll return to the sign-in screen

### Adding a Transaction

1. Fill in the transaction form:
   - **Description**: What the transaction is for
   - **Amount**: Enter the amount (positive number)
   - **Type**: Select Income or Expense
   - **Category**: Choose from predefined categories
   - **Recurring** (optional): Check if this is a recurring transaction
   - **Frequency** (if recurring): Select daily, weekly, monthly, or yearly

2. Click "Add Transaction" button

3. Transaction appears instantly in the list and updates all charts

### Managing Transactions

- **View All**: Scroll through the transaction list
- **Filter**: Use the category dropdown to filter by category
- **Sort**: Use the sort dropdown to order by date or amount
- **Delete**: Hover over a transaction and click the trash icon

### Using the Calendar

1. Navigate to the Calendar section from the sidebar
2. View expenses displayed on each day of the month
3. Click any day to see detailed transactions for that date
4. Use arrow buttons to navigate between months

### Managing Recurring Transactions

1. Navigate to the Recurring section from the sidebar
2. View all your recurring transactions
3. Add new recurring transactions from the Add Transaction form
4. Delete recurring transactions independently
5. Recurring transactions are automatically processed based on frequency

### Setting Your Budget

1. Click the settings icon (gear) in the header
2. Enter your monthly expense limit
3. Enable or disable notifications
4. Click "Save Settings"
5. You'll receive warnings when approaching or exceeding your limit

### Viewing Notifications

1. Click the notification bell icon in the header
2. View all alerts and updates
3. See budget warnings and transaction confirmations
4. Close individual notifications or the entire panel

### Understanding the Dashboard

- **Total Balance**: Income minus expenses
- **Total Income**: Sum of all income transactions
- **Total Expenses**: Sum of all expense transactions
- **Expense Distribution**: Pie chart showing spending by category
- **Income vs Expenses**: Bar chart comparing total income and expenses

## 🎨 Customization

### Colors
Edit the CSS variables in `style.css`:

```css
:root {
    --primary: #6366f1;        /* Primary brand color */
    --success: #10b981;        /* Income/success color */
    --danger: #ef4444;         /* Expense/danger color */
    --bg-primary: #f8fafc;     /* Background color */
    /* ... more variables */
}
```

### Categories
Add or modify categories in `index.html`:

```html
<select id="category" required>
    <option value="Food">Food</option>
    <option value="Your Category">Your Category</option>
    <!-- Add more categories -->
</select>
```

And update the icon mapping in `script.js`:

```javascript
function getCategoryIcon(category) {
    const icons = {
        'Food': 'fas fa-utensils',
        'Your Category': 'fas fa-your-icon',
        // Add more icons
    };
    return icons[category] || 'fas fa-circle';
}
```

## 🛠️ Technical Details

### Technologies Used
- **HTML5**: Semantic markup
- **CSS3**: Modern styling with Grid and Flexbox
- **Vanilla JavaScript**: No frameworks or libraries (except Chart.js)
- **Chart.js**: For data visualization
- **Font Awesome**: For icons
- **Google Fonts**: Inter font family

### Browser Storage
- Uses `localStorage` API for data persistence
- Data structures:
  ```javascript
  // Users
  {
    id: string,
    firstName: string,
    lastName: string,
    email: string,
    password: string, // Note: In production, use proper hashing
    createdAt: ISO string
  }
  
  // Current User Session
  {
    id: string,
    firstName: string,
    lastName: string,
    email: string
  }
  
  // User-Specific Data (stored per user ID)
  {
    transactions: [...],
    recurringTransactions: [...],
    settings: {...},
    notifications: [...]
  }
  
  // Transactions
  {
    id: string,
    description: string,
    amount: number,
    category: string,
    type: 'income' | 'expense',
    date: ISO string,
    isRecurring: boolean,
    frequency: 'daily' | 'weekly' | 'monthly' | 'yearly'
  }
  
  // Recurring Transactions
  {
    ...transaction,
    lastProcessed: ISO string
  }
  
  // Settings
  {
    monthlyLimit: number,
    enableNotifications: boolean
  }
  
  // Notifications
  {
    id: string,
    title: string,
    message: string,
    type: 'success' | 'warning' | 'info',
    date: ISO string,
    read: boolean
  }
  ```

### Responsive Breakpoints
- **Desktop**: 1024px and above
- **Tablet**: 768px - 1023px
- **Mobile**: Below 768px

## 📱 Mobile Features

- **Hamburger Menu**: Collapsible sidebar navigation
- **Touch-Friendly**: Large tap targets for mobile devices
- **Responsive Grid**: Adapts to smaller screens
- **Optimized Layout**: Single column on mobile

## 🎯 Key Features Explained

### Real-time Updates
Every action (add, delete, filter) triggers:
1. Update summary cards
2. Refresh transaction list
3. Update both charts
4. Save to localStorage

### Data Validation
- Required fields validation
- Amount must be a valid number
- Prevents empty or zero transactions
- Confirmation before deletion

### User Experience
- **Instant Feedback**: Success notifications
- **Smooth Animations**: Fade-in effects for new transactions
- **Hover States**: Visual feedback on interactive elements
- **Empty States**: Helpful messages when no data exists

## 🔒 Privacy & Security

- **100% Client-Side**: No data sent to any server
- **Local Storage Only**: All data stays in your browser
- **User Isolation**: Each user's data is completely separate
- **No Tracking**: No analytics or tracking scripts
- **Offline Capable**: Works without internet connection
- **Note**: Passwords are stored in plain text in localStorage. For production use, implement proper password hashing and backend authentication.

## 🐛 Troubleshooting

### Cannot Sign In
- Verify your email and password are correct
- Check if you've registered an account
- Clear browser cache and try again

### Data Not Saving
- Check if localStorage is enabled in your browser
- Clear browser cache and try again
- Check browser console for errors

### Charts Not Displaying
- Ensure Chart.js CDN is loading
- Check internet connection
- Verify browser supports Canvas API

### Mobile Menu Not Working
- Clear browser cache
- Try a different browser
- Check JavaScript console for errors

## 🚀 Future Enhancements

Potential features to add:
- [ ] Password hashing and proper security
- [ ] Password reset functionality
- [ ] Email verification
- [ ] Profile picture upload
- [ ] Export data to CSV/PDF
- [ ] Multiple currency support
- [ ] Budget goals per category
- [ ] Dark mode toggle
- [ ] Monthly/yearly reports with trends
- [ ] Data backup/restore to cloud
- [ ] Bill reminders and due dates
- [ ] Receipt photo attachments
- [ ] Income vs expense trends over time

## 📄 License

This project is free to use for personal and commercial purposes.

## 🤝 Contributing

Feel free to fork this project and customize it for your needs!

## 📧 Support

For issues or questions, please check the code comments or create an issue.

---

**Built with ❤️ using Vanilla JavaScript**

*No frameworks, no build tools, just pure web technologies!*
