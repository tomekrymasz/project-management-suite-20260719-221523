'use server';

import { db } from '@/lib/db';
import { revalidatePath } from 'next/cache';
import { Priority } from '@prisma/client';

export async function createTask(formData: {
  title: string;
  description?: string;
  projectId: string;
  statusId: string;
  priority: Priority;
  userId: string;
}) {
  try {
    const task = await db.task.create({
      data: {
        title: formData.title,
        description: formData.description,
        projectId: formData.projectId,
        statusId: formData.statusId,
        priority: formData.priority,
      },
    });

    // Handle automation rules triggering after task creation
    const automations = await db.automation.findMany({
      where: {
        workspace: { projects: { some: { id: formData.projectId } } },
        trigger: 'TASK_CREATE',
        isActive: true,
      },
    });

    for (const auto of automations) {
      if (auto.action === 'AUTO_ASSIGN_MEMBER') {
        await db.taskAssignee.create({
          data: {
            taskId: task.id,
            userId: formData.userId,
          },
        });
      }
    }

    await db.auditLog.create({
      data: {
        action: 'TASK_CREATE',
        entityId: task.id,
        userId: formData.userId,
        details: JSON.stringify({ title: task.title }),
      },
    });

    revalidatePath(`/workspaces/[workspaceId]/projects/${formData.projectId}/kanban`);
    return { success: true, task };
  } catch (error: any) {
    return { error: error.message || 'Failed to create task' };
  }
}

export async function updateTaskStatus(taskId: string, statusId: string, userId: string) {
  try {
    const updated = await db.task.update({
      where: { id: taskId },
      data: { statusId },
    });

    await db.auditLog.create({
      data: {
        action: 'TASK_STATUS_UPDATE',
        entityId: taskId,
        userId,
        details: JSON.stringify({ statusId }),
      },
    });

    return { success: true, updated };
  } catch (err: any) {
    return { error: err.message };
  }
}
