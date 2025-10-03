import { NextRequest, NextResponse } from 'next/server';
import { db, generateId } from '@/lib/db';
import { Opportunity } from '@/types';

export async function GET() {
  try {
    const opportunities = await db.opportunities.getAll();
    return NextResponse.json(opportunities);
  } catch (error) {
    console.error('Error fetching opportunities:', error);
    return NextResponse.json(
      { error: 'Failed to fetch opportunities' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const opportunities = await db.opportunities.getAll();

    const newOpportunity: Opportunity = {
      id: generateId('opp'),
      companyId: body.companyId,
      role: body.role,
      deadline: body.deadline || undefined,
      status: body.status || 'wishlist',
      notes: body.notes || '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    opportunities.push(newOpportunity);
    await db.opportunities.save(opportunities);

    return NextResponse.json(newOpportunity, { status: 201 });
  } catch (error) {
    console.error('Error creating opportunity:', error);
    return NextResponse.json(
      { error: 'Failed to create opportunity' },
      { status: 500 }
    );
  }
}
