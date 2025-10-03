import Link from 'next/link';
import DeadlineAlerts from '@/components/DeadlineAlerts';

export default function HomePage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-2 text-gray-600">
          Track your internships, job applications, and career opportunities
        </p>
      </div>

      <DeadlineAlerts />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Link
          href="/opportunities"
          className="card hover:shadow-lg transition-shadow cursor-pointer"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Opportunities
          </h3>
          <p className="text-gray-600 text-sm">
            Manage your job applications and internships on a Kanban board
          </p>
        </Link>

        <Link
          href="/companies"
          className="card hover:shadow-lg transition-shadow cursor-pointer"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Companies
          </h3>
          <p className="text-gray-600 text-sm">
            Track companies you&apos;re interested in or have applied to
          </p>
        </Link>

        <Link
          href="/contacts"
          className="card hover:shadow-lg transition-shadow cursor-pointer"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Contacts
          </h3>
          <p className="text-gray-600 text-sm">
            Manage recruiters, alumni, mentors, and networking contacts
          </p>
        </Link>

        <Link
          href="/tasks"
          className="card hover:shadow-lg transition-shadow cursor-pointer"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Tasks</h3>
          <p className="text-gray-600 text-sm">
            Stay on top of your to-do list with deadlines and priorities
          </p>
        </Link>

        <Link
          href="/calendar"
          className="card hover:shadow-lg transition-shadow cursor-pointer"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Calendar
          </h3>
          <p className="text-gray-600 text-sm">
            View all deadlines, interviews, and tasks in one place
          </p>
        </Link>

        <Link
          href="/dashboard"
          className="card hover:shadow-lg transition-shadow cursor-pointer"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Analytics
          </h3>
          <p className="text-gray-600 text-sm">
            Track your application funnel and conversion rates
          </p>
        </Link>

        <Link
          href="/documents"
          className="card hover:shadow-lg transition-shadow cursor-pointer"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Documents
          </h3>
          <p className="text-gray-600 text-sm">
            Manage resumes, cover letters, and application documents
          </p>
        </Link>

        <Link
          href="/offers"
          className="card hover:shadow-lg transition-shadow cursor-pointer"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Offers</h3>
          <p className="text-gray-600 text-sm">
            Track and compare job offers with salary and benefits
          </p>
        </Link>

        <Link
          href="/import"
          className="card hover:shadow-lg transition-shadow cursor-pointer"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Import/Export
          </h3>
          <p className="text-gray-600 text-sm">
            Bulk import or export your data via CSV files
          </p>
        </Link>
      </div>

      <div className="card bg-blue-50 border-blue-200">
        <h3 className="text-lg font-semibold text-blue-900 mb-2">
          Quick Tip: Use Command Palette
        </h3>
        <p className="text-blue-700 text-sm">
          Press <kbd className="px-2 py-1 bg-blue-200 rounded">⌘K</kbd> or{' '}
          <kbd className="px-2 py-1 bg-blue-200 rounded">Ctrl+K</kbd> to
          quickly search and navigate anywhere
        </p>
      </div>
    </div>
  );
}
