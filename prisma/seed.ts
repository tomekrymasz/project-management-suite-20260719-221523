import { PrismaClient, Role, Priority } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash('Password123!', 10);

  // 1. Create Core Users
  const user1 = await prisma.user.upsert({
    where: { email: 'owner@promanage.com' },
    update: {},
    create: {
      email: 'owner@promanage.com',
      name: 'Sarah Owner',
      passwordHash,
    },
  });

  const user2 = await prisma.user.upsert({
    where: { email: 'admin@promanage.com' },
    update: {},
    create: {
      email: 'admin@promanage.com',
      name: 'Alex Admin',
      passwordHash,
    },
  });

  const user3 = await prisma.user.upsert({
    where: { email: 'member@promanage.com' },
    update: {},
    create: {
      email: 'member@promanage.com',
      name: 'John Member',
      passwordHash,
    },
  });

  // 2. Create Workspace
  const workspace = await prisma.workspace.upsert({
    where: { slug: 'acme-corp' },
    update: {},
    create: {
      name: 'Acme Corporation',
      slug: 'acme-corp',
    },
  });

  // 3. Add Memberships
  await prisma.member.upsert({
    where: { userId_workspaceId: { userId: user1.id, workspaceId: workspace.id } },
    update: {},
    create: { userId: user1.id, workspaceId: workspace.id, role: Role.OWNER },
  });

  await prisma.member.upsert({
    where: { userId_workspaceId: { userId: user2.id, workspaceId: workspace.id } },
    update: {},
    create: { userId: user2.id, workspaceId: workspace.id, role: Role.ADMIN },
  });

  await prisma.member.upsert({
    where: { userId_workspaceId: { userId: user3.id, workspaceId: workspace.id } },
    update: {},
    create: { userId: user3.id, workspaceId: workspace.id, role: Role.MEMBER },
  });

  // 4. Create Project
  const project = await prisma.project.create({
    data: {
      name: 'SaaS Platform Redesign',
      description: 'Global migration to Next.js 14 and UI revamp.',
      workspaceId: workspace.id,
    },
  });

  // 5. Create Default Project Statuses
  const statusTodo = await prisma.status.create({
    data: { name: 'To Do', color: '#64748b', position: 1000, projectId: project.id },
  });

  const statusProgress = await prisma.status.create({
    data: { name: 'In Progress', color: '#3b82f6', position: 2000, projectId: project.id },
  });

  const statusDone = await prisma.status.create({
    data: { name: 'Done', color: '#10b981', position: 3000, projectId: project.id },
  });

  // 6. Create Labels
  const labelBug = await prisma.label.create({
    data: { name: 'Bug', color: '#ef4444', projectId: project.id },
  });

  const labelFeature = await prisma.label.create({
    data: { name: 'Feature Request', color: '#8b5cf6', projectId: project.id },
  });

  // 7. Create Demo Tasks
  const task1 = await prisma.task.create({
    data: {
      title: 'Integrate PostgreSQL and Prisma Client',
      description: 'Setup schemas, constraints, and local running docker-compose databases.',
      priority: Priority.HIGH,
      statusId: statusTodo.id,
      projectId: project.id,
      dueDate: new Date(Date.now() + 86400000 * 3), // 3 Days from now
      assignees: {
        create: [
          { userId: user1.id },
          { userId: user2.id },
        ],
      },
      labels: {
        create: [
          { labelId: labelFeature.id }
        ]
      }
    },
  });

  const task2 = await prisma.task.create({
    data: {
      title: 'Fix auth session cookie validation delay',
      description: 'Ensure middleware and adapter refresh times match requirements.',
      priority: Priority.URGENT,
      statusId: statusProgress.id,
      projectId: project.id,
      dueDate: new Date(),
      assignees: {
        create: [
          { userId: user3.id }
        ]
      },
      labels: {
        create: [
          { labelId: labelBug.id }
        ]
      }
    },
  });

  console.log('Database successfully seeded with workspace, members, and custom boards!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
