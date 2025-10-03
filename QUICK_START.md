# 🚀 Quick Start Guide

## Get Started in 2 Steps!

### Step 1: Install Dependencies
Dependencies are already installed! But if you need to reinstall:
```bash
npm install
```

### Step 2: Run the Development Server
```bash
npm run dev
```

### Step 3: Open in Browser
Navigate to: **http://localhost:3000**

---

## 📋 What You'll See

1. **Home Page** - Dashboard with links to all features
2. **Deadline Alerts** - Any upcoming deadlines will appear here
3. **Quick Access Cards** - Click any card to navigate

---

## 🎯 Recommended First Steps

### 1. Add Your First Company
- Click "Companies" from the home page
- Click "Add Company" button
- Fill in: Google, https://google.com
- Click "Create Company"

### 2. Create an Opportunity
- Click "Opportunities" from navigation
- Click "Add Opportunity"
- Select the company you just created
- Enter role: "Software Engineer Intern"
- Set a deadline (optional)
- Choose status: "Wishlist"
- Click "Create Opportunity"

### 3. View the Kanban Board
- Your opportunity will appear in the "Wishlist" column
- Use the dropdown to move it to "Applied" status
- Watch the column counts update!

### 4. Add a Task
- Click "Tasks" from navigation
- Enter: "Update resume for Google"
- Set due date (today or tomorrow)
- Select priority: "High"
- Click "Add"

### 5. Try the Calendar
- Click "Calendar" from navigation
- See your deadlines and tasks visualized

### 6. Check Analytics
- Click "Analytics" from navigation
- View your application funnel with charts

### 7. Use Global Search
- Press **⌘K** (Mac) or **Ctrl+K** (Windows)
- Type to search across all your data
- Press Enter to navigate

---

## 📁 File Structure Quick Reference

```
Key Files:
├── data/               ← Your data is saved here (JSON files)
├── src/app/           ← All pages (opportunities, companies, etc.)
├── src/components/    ← Reusable UI components
├── src/lib/db.ts      ← Database operations
└── PRD.md            ← Full requirements document
```

---

## 🎨 Key Features to Try

### Kanban Board (`/opportunities`)
- Visual pipeline with 6 columns
- Move opportunities between statuses
- See counts update in real-time

### Deadline Alerts (Home page)
- Automatic alerts for deadlines <7 days away
- Red alerts for urgent (≤1 day)
- Yellow alerts for upcoming (2-7 days)
- Click X to dismiss

### Command Palette (Press ⌘K anywhere)
- Search companies, opportunities, contacts
- Keyboard navigation (↑↓)
- Press Enter to jump to result

### CSV Import/Export (`/import`)
- Export all opportunities to CSV
- Import opportunities from CSV
- Auto-creates companies if needed

### Calendar View (`/calendar`)
- Month view with navigation
- Shows deadlines (red) and tasks (blue)
- Previous/Today/Next buttons

### Analytics Dashboard (`/dashboard`)
- Total opportunities count
- Response rate & offer rate
- Bar chart by status
- Pie chart distribution

---

## 💡 Pro Tips

1. **Use Command Palette** - Fastest way to navigate (⌘K)
2. **Set Deadlines** - Get automatic alerts
3. **Create Tasks** - Stay organized with to-dos
4. **Add Contacts** - Track recruiters and alumni
5. **Check Analytics** - Monitor your progress
6. **Export Data** - Backup your data anytime

---

## 🐛 Troubleshooting

### Port Already in Use?
```bash
# Kill process on port 3000 (Windows)
npx kill-port 3000

# Or use a different port
npm run dev -- -p 3001
```

### Module Not Found?
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### Data Not Persisting?
- Check that `/data` folder exists
- Verify JSON files are not empty: `[]`
- Restart the dev server

---

## 📚 Learn More

- **Full Documentation:** [README.md](README.md)
- **Requirements:** [PRD.md](PRD.md)
- **Project Summary:** [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)

---

## 🎉 You're All Set!

The application is ready to use. Start tracking your job search today!

**Happy Job Hunting! 🚀**
