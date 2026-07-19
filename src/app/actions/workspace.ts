'use server';

import { db } from '@/lib/db';
import { revalidatePath } from 'next/cache';
import { Role } from '@prisma/client';

export async function createWorkspace(data: { name: string; slug: string; userId: string }) {
  try {
    const existing = await db.workspace.findUnique({
      where: { slug: data.slug },
    });

    if (existing) {
      return { error: 'Workspace URL slug already in use.' };
    }

    const newWorkspace = await db.workspace.create({
      data: {
        name: data.name,
        slug: data.slug,
        members: {
          create: {
            userId: data.userId,
            role: Role.OWNER,
          },
        },
      },
    });

    // Write audit trail log entry
    await db.auditLog.create({
      data: {
        action: 'WORKSPACE_CREATE',
        entityId: newWorkspace.id,
        userId: data.userId,
        details: JSON.stringify({ name: data.name }),
      },
    });

    revalidatePath('/workspaces');
    return { workspace: newWorkspace };
  } catch (error: any) {
    return { error: error.message || 'Failed to create workspace' };
  }
}
