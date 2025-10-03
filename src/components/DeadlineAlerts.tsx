'use client';

import { useEffect, useState } from 'react';
import { Opportunity, Company } from '@/types';
import { differenceInDays, parseISO } from 'date-fns';

interface AlertItem {
  id: string;
  message: string;
  daysUntil: number;
  opportunity: Opportunity;
}

export default function DeadlineAlerts() {
  const [alerts, setAlerts] = useState<AlertItem[]>([]);
  const [dismissed, setDismissed] = useState<Set<string>>(new Set());
  const [companies, setCompanies] = useState<Company[]>([]);

  useEffect(() => {
    fetchAlerts();
  }, []);

  const fetchAlerts = async () => {
    try {
      const [oppsRes, companiesRes] = await Promise.all([
        fetch('/api/opportunities'),
        fetch('/api/companies'),
      ]);

      const opportunities: Opportunity[] = await oppsRes.json();
      const companiesData: Company[] = await companiesRes.json();
      setCompanies(companiesData);

      const now = new Date();
      const upcomingDeadlines = opportunities
        .filter((opp) => opp.deadline)
        .map((opp) => {
          const deadline = parseISO(opp.deadline!);
          const daysUntil = differenceInDays(deadline, now);
          return { opportunity: opp, daysUntil };
        })
        .filter(({ daysUntil }) => daysUntil >= 0 && daysUntil <= 7)
        .map(({ opportunity, daysUntil }) => ({
          id: opportunity.id,
          message: `Deadline ${daysUntil === 0 ? 'today' : `in ${daysUntil} day${daysUntil > 1 ? 's' : ''}`}`,
          daysUntil,
          opportunity,
        }));

      setAlerts(upcomingDeadlines);
    } catch (error) {
      console.error('Error fetching alerts:', error);
    }
  };

  const handleDismiss = (id: string) => {
    setDismissed(new Set(dismissed).add(id));
  };

  const visibleAlerts = alerts.filter((alert) => !dismissed.has(alert.id));

  if (visibleAlerts.length === 0) return null;

  const getCompanyName = (companyId: string) => {
    return companies.find((c) => c.id === companyId)?.name || 'Unknown';
  };

  return (
    <div className="space-y-2">
      {visibleAlerts.map((alert) => (
        <div
          key={alert.id}
          className={`flex items-center justify-between p-4 rounded-lg border ${
            alert.daysUntil <= 1
              ? 'bg-red-50 border-red-200'
              : 'bg-yellow-50 border-yellow-200'
          }`}
        >
          <div>
            <p
              className={`font-medium ${
                alert.daysUntil <= 1 ? 'text-red-900' : 'text-yellow-900'
              }`}
            >
              {alert.opportunity.role} at{' '}
              {getCompanyName(alert.opportunity.companyId)}
            </p>
            <p
              className={`text-sm ${
                alert.daysUntil <= 1 ? 'text-red-700' : 'text-yellow-700'
              }`}
            >
              {alert.message}
            </p>
          </div>
          <button
            onClick={() => handleDismiss(alert.id)}
            className="text-gray-500 hover:text-gray-700"
            aria-label="Dismiss alert"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
      ))}
    </div>
  );
}
