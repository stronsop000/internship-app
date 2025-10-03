'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Company, OpportunityStatus } from '@/types';

const statuses: OpportunityStatus[] = [
  'wishlist',
  'applied',
  'interviewing',
  'offer',
  'rejected',
  'accepted',
];

export default function NewOpportunityPage() {
  const router = useRouter();
  const [companies, setCompanies] = useState<Company[]>([]);
  const [formData, setFormData] = useState({
    companyId: '',
    role: '',
    deadline: '',
    status: 'wishlist' as OpportunityStatus,
    notes: '',
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchCompanies();
  }, []);

  const fetchCompanies = async () => {
    try {
      const response = await fetch('/api/companies');
      const data = await response.json();
      setCompanies(data);
    } catch (error) {
      console.error('Error fetching companies:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const response = await fetch('/api/opportunities', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        router.push('/opportunities');
      }
    } catch (error) {
      console.error('Error creating opportunity:', error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Add Opportunity</h1>
        <p className="mt-2 text-gray-600">
          Track a new job or internship opportunity
        </p>
      </div>

      <form onSubmit={handleSubmit} className="card space-y-6">
        <div>
          <label htmlFor="companyId" className="label">
            Company *
          </label>
          <select
            id="companyId"
            required
            className="input"
            value={formData.companyId}
            onChange={(e) =>
              setFormData({ ...formData, companyId: e.target.value })
            }
          >
            <option value="">Select a company</option>
            {companies.map((company) => (
              <option key={company.id} value={company.id}>
                {company.name}
              </option>
            ))}
          </select>
          {companies.length === 0 && (
            <p className="text-sm text-gray-500 mt-1">
              No companies available.{' '}
              <a href="/companies/new" className="text-blue-600 hover:underline">
                Add a company first
              </a>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="role" className="label">
            Role/Position *
          </label>
          <input
            type="text"
            id="role"
            required
            className="input"
            placeholder="e.g. Software Engineer Intern"
            value={formData.role}
            onChange={(e) =>
              setFormData({ ...formData, role: e.target.value })
            }
          />
        </div>

        <div>
          <label htmlFor="status" className="label">
            Status
          </label>
          <select
            id="status"
            className="input"
            value={formData.status}
            onChange={(e) =>
              setFormData({
                ...formData,
                status: e.target.value as OpportunityStatus,
              })
            }
          >
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="deadline" className="label">
            Application Deadline
          </label>
          <input
            type="date"
            id="deadline"
            className="input"
            value={formData.deadline}
            onChange={(e) =>
              setFormData({ ...formData, deadline: e.target.value })
            }
          />
        </div>

        <div>
          <label htmlFor="notes" className="label">
            Notes
          </label>
          <textarea
            id="notes"
            rows={4}
            className="input"
            placeholder="Any additional notes..."
            value={formData.notes}
            onChange={(e) =>
              setFormData({ ...formData, notes: e.target.value })
            }
          />
        </div>

        <div className="flex gap-4">
          <button type="submit" className="btn-primary" disabled={submitting}>
            {submitting ? 'Creating...' : 'Create Opportunity'}
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => router.back()}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
