# FinanceFlow - Budget Planner Application

## Project Overview

- **Project Name**: FinanceFlow
- **Type**: Single Page Web Application (React + Vite)
- **Core Functionality**: A comprehensive budget planner that helps users track income, expenses, and savings with visual charts and export capabilities
- **Target Users**: Individuals seeking to manage personal finances, track spending habits, and plan budgets

---

## UI/UX Specification

### Layout Structure

**Page Sections**:
1. **Header** - App title, navigation tabs
2. **Dashboard Grid** - Summary cards, charts, forms
3. **History Panel** - Saved budgets sidebar/modal

**Grid Layout**:
- Desktop: 12-column grid, 3-column card layout
- Tablet: 2-column layout
- Mobile: Single column stack

**Responsive Breakpoints**:
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

### Visual Design

**Color Palette**:
- Primary: `#6366f1` (Indigo-500)
- Secondary: `#8b5cf6` (Violet-500)
- Accent: `#ec4899` (Pink-500)
- Success: `#10b981` (Emerald-500)
- Warning: `#f59e0b` (Amber-500)
- Danger: `#ef4444` (Red-500)
- Background: `#0f172a` (Slate-900)
- Card Background: `#1e293b` (Slate-800)
- Text Primary: `#f8fafc` (Slate-50)
- Text Secondary: `#94a3b8` (Slate-400)

**Gradient Backgrounds**:
- Header: `linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #ec4899 100%)`
- Cards: `linear-gradient(145deg, #1e293b 0%, #334155 100%)`
- Accent highlights: `linear-gradient(135deg, #6366f1 0%, #ec4899 100%)`

**Typography**:
- Font Family: `"Inter", system-ui, sans-serif`
- Headings: 
  - H1: 32px, font-weight 700
  - H2: 24px, font-weight 600
  - H3: 18px, font-weight 600
- Body: 14px, font-weight 400
- Small: 12px, font-weight 400

**Spacing System**:
- Base unit: 4px
- Card padding: 24px
- Section gaps: 24px
- Element gaps: 16px
- Input padding: 12px 16px

**Visual Effects**:
- Card shadows: `0 10px 40px -10px rgba(0, 0, 0, 0.5)`
- Border radius: 16px (cards), 12px (inputs), 8px (buttons)
- Hover transitions: 200ms ease-out
- Input focus: 2px ring with primary color

### Components

**1. Header**
- App logo/title on left
- Tab navigation (Dashboard, History)
- Dark theme styling

**2. Summary Cards** (4 cards in a row)
- Total Income (green accent)
- Total Expenses (red accent)
- Net Savings (blue accent)
- Savings Rate (purple accent)
- Each shows: icon, label, value, percentage change indicator

**3. Budget Form**
- Income section with add/remove income sources
- Expense section with category dropdown
- Real-time calculation as values change

**4. Expense List**
- Categorized expense items
- Edit/delete functionality
- Category color indicators
- Subtotals per category

**5. Charts**
- Pie Chart: Expense distribution by category
- Bar Chart: Income vs Expenses comparison
- Animated on load

**6. History Panel**
- List of saved budgets
- Load/Delete actions
- Timestamp display

**7. Export Buttons**
- Export CSV button
- Export PDF button
- Loading states during export

---

## Functionality Specification

### Core Features

**1. Income Management**
- Add multiple income sources (name + amount)
- Edit existing income entries
- Remove income entries
- Calculate total income automatically

**2. Expense Management**
- Predefined categories: Housing, Food, Transport, Utilities, Entertainment, Healthcare, Shopping, Education, Other
- Custom expense name input
- Amount input per expense
- Category selection dropdown
- Remove expenses

**3. Calculations**
- Total Income = sum of all income sources
- Total Expenses = sum of all expenses
- Net Savings = Total Income - Total Expenses
- Savings Rate = (Net Savings / Total Income) * 100
- Category percentages

**4. Data Visualization**
- Pie chart shows expense breakdown by category
- Bar chart shows income vs expenses comparison
- Charts update in real-time

**5. Save/Load History**
- Save current budget with custom name
- Load saved budgets from localStorage
- Delete saved budgets
- Auto-save last session

**6. Export Functionality**
- CSV export: Download all budget data as CSV file
- PDF export: Download formatted report with tables and summary

### User Interactions

1. **Add Income**: Click "Add Income" → Enter name and amount → Press Enter or click Add
2. **Add Expense**: Select category → Enter name and amount → Click Add
3. **Save Budget**: Click "Save Budget" → Enter name → Confirm
4. **Load Budget**: Click "Load" on history item → Data populates form
5. **Export**: Click export button → File downloads automatically

### Edge Cases
- Empty income/expense lists: Show placeholder message
- Zero income: Display "Add income to start" message
- Negative savings: Show warning indicator
- Very large numbers: Format with commas
- No saved history: Show "No saved budgets" message

---

## Acceptance Criteria

1. ✅ Application loads without errors
2. ✅ User can add/edit/remove income sources
3. ✅ User can add/edit/remove expenses with categories
4. ✅ Summary cards display correct calculated values
5. ✅ Pie chart accurately represents expense distribution
6. ✅ Bar chart shows income vs expenses comparison
7. ✅ Budgets can be saved to localStorage
8. ✅ Saved budgets can be loaded and deleted
9. ✅ CSV export downloads valid CSV file
10. ✅ PDF export downloads formatted PDF report
11. ✅ UI is responsive on mobile/tablet/desktop
12. ✅ All interactions have smooth animations
13. ✅ Dark theme with vibrant accent colors applied

---

## File Structure

```
finance-calculator/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── index.css
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── SummaryCards.jsx
│   │   ├── BudgetForm.jsx
│   │   ├── ExpenseList.jsx
│   │   ├── Charts.jsx
│   │   ├── HistoryPanel.jsx
│   │   └── ExportButtons.jsx
│   ├── hooks/
│   │   └── useLocalStorage.js
│   └── utils/
│       ├── calculations.js
│       └── exportUtils.js
```
