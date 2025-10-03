import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { Task } from '@/types';

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const tasks = await db.tasks.getAll();
    const index = tasks.findIndex((t: Task) => t.id === params.id);

    if (index === -1) {
      return NextResponse.json({ error: 'Task not found' }, { status: 404 });
    }

    const updatedTask: Task = {
      ...tasks[index],
      ...body,
      completedAt: body.completed && !tasks[index].completed ? new Date().toISOString() : tasks[index].completedAt,
    };

    tasks[index] = updatedTask;
    await db.tasks.save(tasks);

    return NextResponse.json(updatedTask);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update task' }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const tasks = await db.tasks.getAll();
    const filtered = tasks.filter((t: Task) => t.id !== params.id);

    await db.tasks.save(filtered);
    return NextResponse.json({ message: 'Task deleted' });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete task' }, { status: 500 });
  }
}
