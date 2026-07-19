import Link from 'next/link';

export default function TaskDetailPage({ params }: { params: { workspaceId: string; projectId: string; taskId: string } }) {
  return (
    <div className="p-8 max-w-2xl">
      <Link href={`/workspaces/${params.workspaceId}/projects/${params.projectId}/kanban`} className="text-xs font-medium text-slate-500 hover:underline">
        &larr; Back to Kanban Board
      </Link>
      <div className="mt-4 bg-white p-8 border rounded-xl shadow-sm">
        <div className="flex gap-2 mb-4">
          <span className="text-xs font-bold px-2.5 py-0.5 bg-blue-100 text-blue-800 rounded">Feature</span>
          <span className="text-xs font-bold px-2.5 py-0.5 bg-rose-100 text-rose-800 rounded">Urgent</span>
        </div>
        <h1 className="text-2xl font-extrabold text-slate-900">Task details: Connect local container Postgres instance</h1>
        <p className="text-sm text-slate-500 mt-2">Assigned to: Sarah Owner</p>
        <div className="mt-6 border-t pt-6">
          <h3 className="font-semibold text-slate-900">Description</h3>
          <p className="text-slate-600 text-sm mt-2 leading-relaxed">
            Must create migrations on prisma schema to deploy. Make sure all container network routes can resolve cleanly locally and in sandbox environments.
          </p>
        </div>
      </div>
    </div>
  );
}
