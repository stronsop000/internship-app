import { NextRequest, NextResponse } from 'next/server';
import { db, generateId } from '@/lib/db';
import { Contact } from '@/types';

export async function GET() {
  try {
    const contacts = await db.contacts.getAll();
    return NextResponse.json(contacts);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch contacts' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const contacts = await db.contacts.getAll();

    const newContact: Contact = {
      id: generateId('contact'),
      name: body.name,
      email: body.email,
      phone: body.phone,
      companyId: body.companyId,
      role: body.role,
      type: body.type || 'other',
      notes: body.notes,
      createdAt: new Date().toISOString(),
    };

    contacts.push(newContact);
    await db.contacts.save(contacts);

    return NextResponse.json(newContact, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create contact' }, { status: 500 });
  }
}
