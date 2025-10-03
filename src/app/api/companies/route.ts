import { NextRequest, NextResponse } from 'next/server';
import { db, generateId } from '@/lib/db';
import { Company } from '@/types';

export async function GET() {
  try {
    const companies = await db.companies.getAll();
    return NextResponse.json(companies);
  } catch (error) {
    console.error('Error fetching companies:', error);
    return NextResponse.json(
      { error: 'Failed to fetch companies' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const companies = await db.companies.getAll();

    const newCompany: Company = {
      id: generateId('c'),
      name: body.name,
      website: body.website || '',
      notes: body.notes || '',
      createdAt: new Date().toISOString(),
    };

    companies.push(newCompany);
    await db.companies.save(companies);

    return NextResponse.json(newCompany, { status: 201 });
  } catch (error) {
    console.error('Error creating company:', error);
    return NextResponse.json(
      { error: 'Failed to create company' },
      { status: 500 }
    );
  }
}
