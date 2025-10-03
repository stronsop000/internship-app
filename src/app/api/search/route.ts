import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { SearchResult, Company, Opportunity, Contact } from '@/types';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const query = searchParams.get('q')?.toLowerCase() || '';

    if (!query) {
      return NextResponse.json([]);
    }

    const [companies, opportunities, contacts] = await Promise.all([
      db.companies.getAll(),
      db.opportunities.getAll(),
      db.contacts.getAll(),
    ]);

    const results: SearchResult[] = [];

    // Search companies
    companies.forEach((company: Company) => {
      if (company.name.toLowerCase().includes(query)) {
        results.push({
          id: company.id,
          type: 'company',
          title: company.name,
          subtitle: company.website,
          url: `/companies`,
        });
      }
    });

    // Search opportunities
    opportunities.forEach((opp: Opportunity) => {
      const company = companies.find((c: Company) => c.id === opp.companyId);
      if (
        opp.role.toLowerCase().includes(query) ||
        company?.name.toLowerCase().includes(query)
      ) {
        results.push({
          id: opp.id,
          type: 'opportunity',
          title: opp.role,
          subtitle: company?.name,
          url: `/opportunities`,
        });
      }
    });

    // Search contacts
    contacts.forEach((contact: Contact) => {
      if (contact.name.toLowerCase().includes(query)) {
        const company = companies.find((c: Company) => c.id === contact.companyId);
        results.push({
          id: contact.id,
          type: 'contact',
          title: contact.name,
          subtitle: company?.name || contact.role,
          url: `/contacts`,
        });
      }
    });

    return NextResponse.json(results.slice(0, 10));
  } catch (error) {
    console.error('Error searching:', error);
    return NextResponse.json(
      { error: 'Search failed' },
      { status: 500 }
    );
  }
}
