import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { Opportunity } from '@/types';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const opportunities = await db.opportunities.getAll();
    const opportunity = opportunities.find((o: Opportunity) => o.id === params.id);

    if (!opportunity) {
      return NextResponse.json(
        { error: 'Opportunity not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(opportunity);
  } catch (error) {
    console.error('Error fetching opportunity:', error);
    return NextResponse.json(
      { error: 'Failed to fetch opportunity' },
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
    const opportunities = await db.opportunities.getAll();
    const index = opportunities.findIndex((o: Opportunity) => o.id === params.id);

    if (index === -1) {
      return NextResponse.json(
        { error: 'Opportunity not found' },
        { status: 404 }
      );
    }

    const updatedOpportunity: Opportunity = {
      ...opportunities[index],
      companyId: body.companyId,
      role: body.role,
      deadline: body.deadline || undefined,
      status: body.status,
      notes: body.notes || '',
      updatedAt: new Date().toISOString(),
    };

    opportunities[index] = updatedOpportunity;
    await db.opportunities.save(opportunities);

    return NextResponse.json(updatedOpportunity);
  } catch (error) {
    console.error('Error updating opportunity:', error);
    return NextResponse.json(
      { error: 'Failed to update opportunity' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const opportunities = await db.opportunities.getAll();
    const filteredOpportunities = opportunities.filter(
      (o: Opportunity) => o.id !== params.id
    );

    if (opportunities.length === filteredOpportunities.length) {
      return NextResponse.json(
        { error: 'Opportunity not found' },
        { status: 404 }
      );
    }

    await db.opportunities.save(filteredOpportunities);

    return NextResponse.json({ message: 'Opportunity deleted successfully' });
  } catch (error) {
    console.error('Error deleting opportunity:', error);
    return NextResponse.json(
      { error: 'Failed to delete opportunity' },
      { status: 500 }
    );
  }
}
