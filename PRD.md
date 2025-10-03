# Internship & Job Tracker – Product Requirements Document (PRD)

## Overview

A sophisticated web application for college students to track internships and job applications, deadlines, networking contacts, interviews, tasks, and offers.

- **Frontend:** React + Next.js (UI, routing, state management)
- **Backend:** JSON file storage (MVP persistence; replaceable with DB later)
- **Architecture:** Client fetches/updates JSON via Next.js API routes

---

## Functional Requirements

### FR-1: Company Management

- **ID:** FR-1
- **Layer:**
  - Frontend: Form at `/companies/new`
  - Backend: API writes to `companies.json`
- **Trigger:** User clicks "Add Company"
- **Behavior:** Create, edit, and list companies.
- **Acceptance Criteria:**
  - ✅ Companies persist in JSON
  - ✅ Companies appear in opportunity dropdowns

### FR-2: Opportunity Tracking

- **ID:** FR-2
- **Layer:**
  - Frontend: Form at `/opportunities/new`
  - Backend: Writes to `opportunities.json`
- **Trigger:** User clicks "Add Opportunity"
- **Behavior:** Store role, deadline, status, and notes.
- **Acceptance Criteria:**
  - ✅ Status updates reflect in Kanban
  - ✅ Deadlines visible in calendar

### FR-3: Kanban Board

- **ID:** FR-3
- **Layer:**
  - Frontend: Kanban view with drag & drop by status
  - Backend: Update status in `opportunities.json`
- **Trigger:** User visits `/opportunities`
- **Behavior:** Manage opportunity progress visually.
- **Acceptance Criteria:**
  - ✅ Drag/drop updates status
  - ✅ Column counts refresh instantly

### FR-4: Deadline Alerts

- **ID:** FR-4
- **Layer:**
  - Backend: API checks deadlines in JSON
  - Frontend: Renders alerts
- **Trigger:** User opens dashboard
- **Behavior:** Notify if deadlines <7 days.
- **Acceptance Criteria:**
  - ✅ Alerts appear 7 & 1 days before
  - ✅ Alerts dismissible

### FR-5: Contact & Networking

- **ID:** FR-5
- **Layer:**
  - Frontend: `/contacts/new` form
  - Backend: Update `contacts.json` & `interactions.json`
- **Trigger:** User adds contact or logs interaction
- **Behavior:** Save recruiters, alumni, mentors, and interactions.
- **Acceptance Criteria:**
  - ✅ Contact searchable by name/company
  - ✅ Interactions timestamped
  - ✅ Follow-up task auto-generated

### FR-6: Task Management

- **ID:** FR-6
- **Layer:**
  - Backend: Writes to `tasks.json`
  - Frontend: `/tasks` view
- **Trigger:** User creates task or system generates follow-up
- **Behavior:** To-do list with due dates.
- **Acceptance Criteria:**
  - ✅ Overdue tasks marked red
  - ✅ Tasks toggle complete/incomplete

### FR-7: Interview Scheduling

- **ID:** FR-7
- **Layer:**
  - Frontend: Calendar picker UI
  - Backend: Stores in `interviews.json`
- **Trigger:** User schedules interview
- **Behavior:** Interview appears on calendar/dashboard.
- **Acceptance Criteria:**
  - ✅ Visible in `/calendar`
  - ✅ Reminder 48h before

### FR-8: Offer Management

- **ID:** FR-8
- **Layer:**
  - Frontend: `/offers/new` form
  - Backend: Writes to `offers.json`
- **Trigger:** User logs offer
- **Behavior:** Record salary, bonus, deadline.
- **Acceptance Criteria:**
  - ✅ Offer tied to opportunity
  - ✅ Deadline reminder triggers

### FR-9: CSV Import

- **ID:** FR-9
- **Layer:** Backend parses CSV → Updates JSON
- **Trigger:** User uploads CSV at `/import`
- **Behavior:** Import opportunities or contacts in bulk.
- **Acceptance Criteria:**
  - ✅ Duplicates handled gracefully
  - ✅ ≥90% of rows import successfully

### FR-10: CSV Export

- **ID:** FR-10
- **Layer:** Backend converts JSON → CSV
- **Trigger:** User clicks "Export"
- **Behavior:** Download data for external use.
- **Acceptance Criteria:**
  - ✅ CSV includes all active fields
  - ✅ Opens in Excel/Google Sheets

### FR-11: Calendar View

- **ID:** FR-11
- **Layer:**
  - Frontend: Calendar UI
  - Backend: Aggregate deadlines, interviews, tasks
- **Trigger:** User navigates to `/calendar`
- **Behavior:** Show timeline of events.
- **Acceptance Criteria:**
  - ✅ Deadlines, interviews, tasks display correctly
  - ✅ Supports month/week/day views

### FR-12: Search & Filtering

- **ID:** FR-12
- **Layer:**
  - Frontend: Search bar + filter UI
  - Backend: Query JSON in-memory
- **Trigger:** User types in search/filter
- **Behavior:** Filter opportunities by company, deadline, status.
- **Acceptance Criteria:**
  - ✅ Results update instantly
  - ✅ Filters can be combined

### FR-13: Analytics Dashboard

- **ID:** FR-13
- **Layer:**
  - Backend: Aggregate stats from JSON
  - Frontend: Render charts/tables
- **Trigger:** User visits `/dashboard`
- **Behavior:** Show application funnel & conversion rates.
- **Acceptance Criteria:**
  - ✅ Displays counts by status
  - ✅ Shows response rate & offers

### FR-14: Document Tracking

- **ID:** FR-14
- **Layer:**
  - Backend: Store file metadata in `documents.json`
  - Frontend: `/documents` view
- **Trigger:** User uploads resume/cover letter
- **Behavior:** Track versions of resumes/docs.
- **Acceptance Criteria:**
  - ✅ User labels versions (v1, v2, etc.)
  - ✅ Documents link to opportunities

### FR-15: Global Search (Command Palette)

- **ID:** FR-15
- **Layer:**
  - Frontend: Search modal (⌘K / Ctrl+K)
  - Backend: Search across all JSON files
- **Trigger:** User presses search shortcut
- **Behavior:** Jump to any entity quickly.
- **Acceptance Criteria:**
  - ✅ Search returns results across all entities
  - ✅ Selecting result navigates to detail page

---

## Non-Functional Requirements

- **NFR-1:** Mobile-first responsive design
- **NFR-2:** Accessible (WCAG AA)
- **NFR-3:** JSON persistence for MVP (replaceable with DB later)
- **NFR-4:** Data export/import supported
- **NFR-5:** Minimal latency (<200ms for JSON queries up to 5,000 records)

---

## Example JSON Structures

### Company

```json
{
  "id": "c1",
  "name": "Google",
  "website": "https://google.com",
  "notes": "Applied via Handshake"
}
```
