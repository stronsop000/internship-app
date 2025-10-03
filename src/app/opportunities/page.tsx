'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Opportunity, Company, OpportunityStatus } from '@/types';

const columns: { status: OpportunityStatus; label: string }[] = [
  { status: 'wishlist', label: 'Wishlist' },
  { status: 'applied', label: 'Applied' },
  { status: 'interviewing', label: 'Interviewing' },
  { status: 'offer', label: 'Offer' },
  { status: 'rejected', label: 'Rejected' },
  { status: 'accepted', label: 'Accepted' },
];

export default function OpportunitiesPage() {
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [oppsRes, companiesRes] = await Promise.all([
        fetch('/api/opportunities'),
        fetch('/api/companies'),
      ]);

      const oppsData = await oppsRes.json();
      const companiesData = await companiesRes.json();

      setOpportunities(oppsData);
      setCompanies(companiesData);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (opportunityId: string, newStatus: OpportunityStatus) => {
    const opportunity = opportunities.find((o) => o.id === opportunityId);
    if (!opportunity) return;

    // Optimistic update
    setOpportunities(
      opportunities.map((o) =>
        o.id === opportunityId
          ? { ...o, status: newStatus, updatedAt: new Date().toISOString() }
          : o
      )
    );

    try {
      await fetch(`/api/opportunities/${opportunityId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...opportunity, status: newStatus }),
      });
    } catch (error) {
      console.error('Error updating opportunity:', error);
      fetchData();
    }
  };

  const getCompanyName = (companyId: string) => {
    return companies.find((c) => c.id === companyId)?.name || 'Unknown';
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Opportunities</h1>
          <p className="mt-2 text-gray-600">Kanban board view</p>
        </div>
        <Link href="/opportunities/new" className="btn-primary">
          Add Opportunity
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 overflow-x-auto">
        {columns.map((column) => {
          const columnOpportunities = opportunities.filter(
            (o) => o.status === column.status
          );

          return (
            <div
              key={column.status}
              className="bg-gray-100 rounded-lg p-4 min-h-[500px] min-w-[250px]"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">{column.label}</h3>
                <span className="text-sm text-gray-500">
                  {columnOpportunities.length}
                </span>
              </div>

              <div className="space-y-3">
                {columnOpportunities.map((opportunity) => (
                  <div
                    key={opportunity.id}
                    className="bg-white rounded-lg p-3 shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
                  >
                    <h4 className="font-medium text-gray-900 text-sm mb-1">
                      {opportunity.role}
                    </h4>
                    <p className="text-xs text-gray-600 mb-2">
                      {getCompanyName(opportunity.companyId)}
                    </p>

                    {opportunity.deadline && (
                      <p className="text-xs text-gray-500 mb-2">
                        Deadline:{' '}
                        {new Date(opportunity.deadline).toLocaleDateString()}
                      </p>
                    )}

                    {opportunity.notes && (
                      <p className="text-xs text-gray-500 mb-2 line-clamp-2">
                        {opportunity.notes}
                      </p>
                    )}

                    <select
                      value={opportunity.status}
                      onChange={(e) =>
                        handleStatusChange(
                          opportunity.id,
                          e.target.value as OpportunityStatus
                        )
                      }
                      className="text-xs border border-gray-300 rounded px-2 py-1 w-full mt-2"
                    >
                      {columns.map((col) => (
                        <option key={col.status} value={col.status}>
                          Move to {col.label}
                        </option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
