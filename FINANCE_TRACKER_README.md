# 💰 Personal Finance Tracker

A comprehensive, client-side personal finance tracking application built with HTML, CSS, and JavaScript. Manage your expenses, set budgets, visualize spending patterns, and track financial habits—all without requiring a backend server.

## ✨ Features

### Core Expense Management
- **Add Expenses**: Quick form to add new expenses with description, amount, category, date, and optional notes
- **Edit Expenses**: Modify existing expense records by clicking the Edit button
- **Delete Expenses**: Remove expenses from your tracker (with confirmation)
- **Monthly Organization**: Automatically organizes expenses by month with easy navigation

### Budget Management
- **Overall Monthly Budget**: Set a maximum monthly spending limit
- **Category-Specific Budgets**: Define spending limits for each expense category
- **Real-time Budget Tracking**: Visual indicators show spending vs. budget status
- **Budget Alerts**: Color-coded warnings when spending exceeds category or monthly budgets

### Expense Categories
The app includes 8 built-in categories with emoji indicators:
- 🍔 Food & Dining
- 🚗 Transport
- 🎬 Entertainment
- 💡 Utilities
- 🏥 Health & Fitness
- 🛍️ Shopping
- 📚 Education
- 📌 Other

### Analytics & Visualization
- **Spending by Category Chart**: Doughnut chart showing expense breakdown by category
- **Spending Trend Chart**: Line chart showing daily spending patterns over the current month
- **Key Statistics**:
  - Total Expenses
  - Average Expense Amount
  - Largest Single Expense
  - Top Spending Category
- **Real-time Updates**: Charts automatically update as you add/modify expenses

### Reports & Insights
- **Category Breakdown**: Table view of spending by category with percentages
- **Top Expenses**: List of your 10 largest expenses in the current month
- **Monthly Summaries**: Quick overview of your financial status

### Filtering & Organization
- **Category Filters**: Quickly view expenses from specific categories
- **Month Navigation**: Browse expenses from previous or future months
- **Expense Table**: Comprehensive list showing date, description, category, amount, and actions

### Data Persistence
- **Local Storage**: All data is stored in your browser's local storage
- **No Server Required**: Complete privacy—your financial data never leaves your device
- **Automatic Saving**: All changes are saved instantly
- **Data Backup**: Data persists across browser sessions

## 🚀 Getting Started

### Opening the Application
1. The application is served at the root URL (`http://localhost:3000`)
2. The interface loads automatically in a full-screen iframe
3. Your data will persist across sessions thanks to local storage

### Adding Your First Expense
1. Fill in the "Add Expense" form on the left side:
   - **Description**: What was the expense for? (e.g., "Coffee at Starbucks")
   - **Amount**: How much did it cost? (e.g., 5.50)
   - **Category**: Choose from 8 categories
   - **Date**: Pick the date of the expense
   - **Notes** (optional): Add additional details
2. Click "Add Expense" or "Clear" to reset the form
3. Your expense appears in the Expenses tab immediately

### Setting Your Budget
1. Click the "⚙️ Set Budgets" button in the Monthly Summary card
2. Set your overall monthly budget (optional)
3. Set individual category budgets (optional)
4. Click "Save Budgets" to apply changes
5. Your budget status updates in real-time

### Viewing Your Data

#### Expenses Tab (Default)
- View all expenses as a sortable table
- Filter by category using the filter buttons
- Edit or delete expenses with action buttons
- See date, description, category, and amount at a glance

#### Analytics Tab
- View key statistics about your spending
- Explore the "Spending by Category" doughnut chart
- Check the "Spending Trend" line chart for daily patterns
- Identify your top spending category

#### Reports Tab
- See category breakdown with percentages
- Review your 10 largest expenses
- Export mentally or take screenshots for record-keeping

### Month Navigation
Use the "← Prev" and "Next →" buttons in the Monthly Summary to:
- View previous months' expenses and budgets
- Plan for future months
- Compare spending patterns across months

## 📊 Data Storage

### Where is My Data Stored?
All your financial data is stored in **browser local storage** under the key `financeTrackerData`. This means:
- ✅ Your data is 100% private—never sent to any server
- ✅ Your data persists across browser sessions
- ✅ Your data remains on your device

### Accessing Your Raw Data
Open the browser's Developer Tools (F12) and run:
```javascript
console.log(JSON.parse(localStorage.getItem('financeTrackerData')))
```

### Clearing Your Data
To reset the app and delete all expenses and budgets:
```javascript
localStorage.removeItem('financeTrackerData')
// Refresh the page
```

⚠️ **Warning**: This action cannot be undone!

## 🎨 Design & Responsiveness

- **Mobile-Friendly**: Responsive design adapts to all screen sizes
- **Color-Coded Categories**: Each category has a distinct color for quick visual identification
- **Intuitive UI**: Clean, modern interface with helpful emoji indicators
- **Real-time Updates**: All charts and summaries update instantly as you make changes
- **Professional Styling**: Gradient cards, smooth animations, and polished interactions

## 🔧 Technical Details

### Technologies Used
- **HTML5**: Semantic structure
- **CSS3**: Custom styling with CSS variables for theming
- **Vanilla JavaScript**: No frameworks, no dependencies (except Chart.js for visualization)
- **Chart.js 3.9.1**: Professional charts via CDN
- **Local Storage API**: Client-side data persistence
- **Responsive Design**: Mobile-first approach

### Key JavaScript Features
- Dynamic form handling with validation
- Real-time data updates without page refresh
- Chart rendering and destruction
- Local storage CRUD operations
- Date filtering and month navigation
- Currency formatting and calculations

### Browser Compatibility
- Modern browsers with ES6 support
- Local Storage API support required
- Canvas element support (for charts)
- CSS Grid and Flexbox support

## 💡 Tips & Best Practices

1. **Regular Input**: Add expenses as you spend to avoid forgetting details
2. **Category Consistency**: Use the same categories consistently for better insights
3. **Monthly Reviews**: Use the Reports tab to analyze your spending habits
4. **Budget Planning**: Set realistic budgets based on historical spending patterns
5. **Notes Usage**: Add notes to expenses you might forget about (medical costs, business expenses)
6. **Data Backup**: Periodically take screenshots of your data for backup purposes

## 🎯 Use Cases

- 📝 **Personal Finance Management**: Track daily expenses and manage your budget
- 💼 **Small Business Tracking**: Monitor small business expenses by category
- 🎓 **Student Budget**: Keep track of student spending and meal plan usage
- 👥 **Household Expenses**: Family members can use separate browsers/devices
- 💰 **Savings Goals**: Monitor spending to achieve savings targets
- 📊 **Financial Analysis**: Analyze patterns to understand spending behavior

## 🔒 Privacy & Security

- **Zero Backend**: No data transmission to any server
- **Client-Side Only**: All processing happens in your browser
- **No Tracking**: No analytics or tracking of your financial data
- **Local Storage**: Data stored locally in your browser only
- **Secure by Default**: As secure as your browser's local storage

## ⚙️ Configuration

### Customizing Categories
To modify categories, edit the `CATEGORIES` object in the JavaScript section. Each category includes:
- `name`: Display name with emoji
- `color`: Hex color code for charts and badges

### Customizing Colors
Modify CSS variables in the `:root` section to change the overall color scheme:
```css
--primary: #6366f1;           /* Main color */
--success: #10b981;           /* Success state */
--warning: #f59e0b;           /* Warning state */
--danger: #ef4444;            /* Danger state */
```

## 📱 Responsive Breakpoints

The app is optimized for:
- **Desktop**: Full 2-column layout
- **Tablet**: Responsive grid adjustments
- **Mobile**: Single column, optimized touch targets

## 🐛 Troubleshooting

### Data Appears to Be Lost
1. Check if you're in incognito/private mode (data won't persist)
2. Verify local storage isn't disabled in browser settings
3. Check browser console for errors (F12)

### Charts Not Showing
1. Ensure Chart.js CDN is loading (check Network tab in DevTools)
2. Check for JavaScript errors in console
3. Ensure you have expenses in the current month

### Budget Not Updating
1. Click "Save Budgets" button (simply entering values doesn't save)
2. Verify the budget was saved via Developer Tools

## 📈 Future Enhancement Ideas

- 📥 Export data as CSV/PDF
- 📤 Import data from spreadsheets
- 🎯 Savings goals with progress tracking
- 📊 More advanced analytics (trends, projections)
- 🏷️ Custom tags and expense notes
- 📅 Recurring expenses
- 💾 Cloud sync option
- 📱 Mobile app version
- 🌙 Dark mode toggle

## 📄 License

This application is open-source and free to use and modify.

## 🎉 Enjoy Your Finance Tracker!

Start managing your expenses today with complete privacy and control. Make smarter financial decisions with real-time insights into your spending patterns.

**Happy tracking! 💰**
