import { NextRequest, NextResponse } from 'next/server';
import { db, generateId } from '@/lib/db';
import { Task } from '@/types';

export async function GET() {
  try {
    const tasks = await db.tasks.getAll();
    return NextResponse.json(tasks);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch tasks' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const tasks = await db.tasks.getAll();

    const newTask: Task = {
      id: generateId('task'),
      title: body.title,
      description: body.description || '',
      dueDate: body.dueDate,
      completed: false,
      opportunityId: body.opportunityId,
      contactId: body.contactId,
      priority: body.priority || 'medium',
      createdAt: new Date().toISOString(),
    };

    tasks.push(newTask);
    await db.tasks.save(tasks);

    return NextResponse.json(newTask, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create task' }, { status: 500 });
  }
}
