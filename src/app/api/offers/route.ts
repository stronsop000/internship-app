import { NextRequest, NextResponse } from 'next/server';
import { db, generateId } from '@/lib/db';
import { Offer } from '@/types';

export async function GET() {
  try {
    return NextResponse.json(await db.offers.getAll());
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch offers' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const offers = await db.offers.getAll();
    const newOffer: Offer = {
      id: generateId('offer'),
      ...body,
      createdAt: new Date().toISOString(),
    };
    offers.push(newOffer);
    await db.offers.save(offers);
    return NextResponse.json(newOffer, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create offer' }, { status: 500 });
  }
}
