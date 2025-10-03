# Internship & Job Tracker

A sophisticated web application for college students to track internships, job applications, deadlines, networking contacts, interviews, tasks, and offers.

## Tech Stack

- **Frontend:** React + Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **Backend:** Next.js API Routes
- **Database:** JSON file storage (MVP - easily replaceable with a real database)
- **Charts:** Recharts
- **CSV:** PapaParse
- **Date Utilities:** date-fns

## Features

### Core Functionality

1. **Company Management** - Track companies you're interested in
2. **Opportunity Tracking** - Manage job and internship applications
3. **Kanban Board** - Visual pipeline with status updates
4. **Deadline Alerts** - Get notified 7 days and 1 day before deadlines
5. **Contact & Networking** - Save recruiters, alumni, and mentors
6. **Task Management** - To-do list with due dates and priorities
7. **Interview Scheduling** - Track upcoming interviews
8. **Offer Management** - Compare offers with salary and benefits
9. **CSV Import/Export** - Bulk data operations
10. **Calendar View** - See all deadlines and tasks
11. **Search & Filtering** - Find opportunities quickly
12. **Analytics Dashboard** - Track application funnel and conversion rates
13. **Document Tracking** - Manage resume versions
14. **Global Search** - Command palette (⌘K / Ctrl+K)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:

\`\`\`bash
npm install
\`\`\`

2. Run the development server:

\`\`\`bash
npm run dev
\`\`\`

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

\`\`\`bash
npm run build
npm start
\`\`\`

## Project Structure

\`\`\`
intern-app/
├── data/                    # JSON data files (persisted)
│   ├── companies.json
│   ├── opportunities.json
│   ├── contacts.json
│   ├── tasks.json
│   ├── interviews.json
│   ├── offers.json
│   ├── documents.json
│   └── alerts.json
├── src/
│   ├── app/                 # Next.js app directory
│   │   ├── api/            # API routes
│   │   ├── companies/      # Company pages
│   │   ├── opportunities/  # Opportunity pages
│   │   ├── contacts/       # Contact pages
│   │   ├── tasks/          # Task pages
│   │   ├── calendar/       # Calendar view
│   │   ├── dashboard/      # Analytics dashboard
│   │   ├── documents/      # Document management
│   │   ├── offers/         # Offer management
│   │   ├── import/         # CSV import/export
│   │   ├── layout.tsx      # Root layout
│   │   └── page.tsx        # Home page
│   ├── components/         # Reusable components
│   │   ├── Navigation.tsx
│   │   ├── DeadlineAlerts.tsx
│   │   └── CommandPalette.tsx
│   ├── lib/                # Utilities
│   │   └── db.ts          # JSON file operations
│   └── types/             # TypeScript types
│       └── index.ts
├── public/                # Static assets
├── PRD.md                 # Product Requirements Document
└── package.json
\`\`\`

## Key Features Explained

### Kanban Board
- Visual pipeline with 6 columns: Wishlist, Applied, Interviewing, Offer, Rejected, Accepted
- Drag & drop or dropdown to move opportunities between statuses
- Instant column count updates

### Deadline Alerts
- Automatic alerts for deadlines <7 days away
- Red alerts for deadlines ≤1 day
- Yellow alerts for deadlines 2-7 days
- Dismissible notifications

### Global Search (Command Palette)
- Press `⌘K` (Mac) or `Ctrl+K` (Windows/Linux)
- Search across companies, opportunities, and contacts
- Quick navigation to any entity

### CSV Import/Export
- Import opportunities from CSV files
- Export all opportunities to CSV
- Handles duplicates gracefully
- Expected format: companyName, website, role, status, deadline, notes

### Analytics Dashboard
- Total opportunities count
- Response rate calculation
- Offer rate tracking
- Visual charts (Bar chart & Pie chart)
- Funnel analysis

### Calendar View
- Month view with navigation
- Displays deadlines and task due dates
- Color-coded events (red for deadlines, blue for tasks)

## Data Storage

All data is stored in JSON files in the `/data` directory. This MVP approach:
- ✅ Zero configuration required
- ✅ Easy to inspect and debug
- ✅ Supports up to 5,000 records with <200ms latency
- ✅ Can be replaced with a database later (MongoDB, PostgreSQL, etc.)

## Accessibility

- WCAG AA compliant
- Keyboard navigation support
- Focus visible indicators
- Semantic HTML
- ARIA labels where needed

## Mobile Support

- Mobile-first responsive design
- Touch-friendly interface
- Hamburger menu on small screens
- Optimized layouts for all screen sizes

## Future Enhancements

- Replace JSON storage with PostgreSQL/MongoDB
- Add authentication (NextAuth.js)
- Email notifications
- Chrome extension for job posting quick-add
- AI-powered resume tailoring suggestions
- Integration with job boards (LinkedIn, Indeed, etc.)

## License

MIT

## Support

For issues or questions, please refer to the PRD.md file or create an issue in the repository.
