import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { stringify } from 'csv-stringify/sync';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const projectId = searchParams.get('projectId');

  if (!projectId) {
    return NextResponse.json({ error: 'Missing parameter: projectId' }, { status: 400 });
  }

  try {
    const tasks = await db.task.findMany({
      where: { projectId },
      include: { status: true },
    });

    const rows = tasks.map((t) => ({
      ID: t.id,
      Title: t.title,
      Description: t.description || '',
      Priority: t.priority,
      Status: t.status.name,
      DueDate: t.dueDate ? t.dueDate.toISOString() : '',
    }));

    const csv = stringify(rows, { header: true });

    return new NextResponse(csv, {
      headers: {
        'Content-Type': 'text/csv',
        'Content-Disposition': `attachment; filename="tasks-project-${projectId}.csv"`,
      },
    });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
