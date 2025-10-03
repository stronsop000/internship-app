'use client';

import { useEffect, useState } from 'react';
import { Offer, Opportunity, Company } from '@/types';

export default function OffersPage() {
  const [offers, setOffers] = useState<Offer[]>([]);
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [companies, setCompanies] = useState<Company[]>([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const [offersRes, oppsRes, companiesRes] = await Promise.all([
      fetch('/api/offers'),
      fetch('/api/opportunities'),
      fetch('/api/companies'),
    ]);
    setOffers(await offersRes.json());
    setOpportunities(await oppsRes.json());
    setCompanies(await companiesRes.json());
  };

  const getOpportunityDetails = (oppId: string) => {
    const opp = opportunities.find((o) => o.id === oppId);
    if (!opp) return { role: 'Unknown', company: 'Unknown' };
    const company = companies.find((c) => c.id === opp.companyId);
    return { role: opp.role, company: company?.name || 'Unknown' };
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Offers</h1>
      </div>

      {offers.length === 0 ? (
        <div className="text-center py-12 text-gray-500">No offers yet</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {offers.map((offer) => {
            const { role, company } = getOpportunityDetails(offer.opportunityId);
            return (
              <div key={offer.id} className="card">
                <h3 className="text-xl font-semibold">{role}</h3>
                <p className="text-gray-600">{company}</p>
                {offer.salary && (
                  <p className="text-lg font-medium text-green-600 mt-2">
                    ${offer.salary.toLocaleString()}/year
                  </p>
                )}
                {offer.bonus && <p className="text-sm text-gray-600">Bonus: ${offer.bonus.toLocaleString()}</p>}
                {offer.equity && <p className="text-sm text-gray-600">Equity: {offer.equity}</p>}
                {offer.location && <p className="text-sm text-gray-600">Location: {offer.location}</p>}
                {offer.deadline && (
                  <p className="text-sm text-red-600 mt-2">
                    Deadline: {new Date(offer.deadline).toLocaleDateString()}
                  </p>
                )}
                {offer.notes && <p className="text-sm text-gray-500 mt-2">{offer.notes}</p>}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
