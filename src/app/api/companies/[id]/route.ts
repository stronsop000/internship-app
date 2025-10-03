import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { Company } from '@/types';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const companies = await db.companies.getAll();
    const company = companies.find((c: Company) => c.id === params.id);

    if (!company) {
      return NextResponse.json({ error: 'Company not found' }, { status: 404 });
    }

    return NextResponse.json(company);
  } catch (error) {
    console.error('Error fetching company:', error);
    return NextResponse.json(
      { error: 'Failed to fetch company' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const companies = await db.companies.getAll();
    const index = companies.findIndex((c: Company) => c.id === params.id);

    if (index === -1) {
      return NextResponse.json({ error: 'Company not found' }, { status: 404 });
    }

    const updatedCompany: Company = {
      ...companies[index],
      name: body.name,
      website: body.website || '',
      notes: body.notes || '',
    };

    companies[index] = updatedCompany;
    await db.companies.save(companies);

    return NextResponse.json(updatedCompany);
  } catch (error) {
    console.error('Error updating company:', error);
    return NextResponse.json(
      { error: 'Failed to update company' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const companies = await db.companies.getAll();
    const filteredCompanies = companies.filter((c: Company) => c.id !== params.id);

    if (companies.length === filteredCompanies.length) {
      return NextResponse.json({ error: 'Company not found' }, { status: 404 });
    }

    await db.companies.save(filteredCompanies);

    return NextResponse.json({ message: 'Company deleted successfully' });
  } catch (error) {
    console.error('Error deleting company:', error);
    return NextResponse.json(
      { error: 'Failed to delete company' },
      { status: 500 }
    );
  }
}
