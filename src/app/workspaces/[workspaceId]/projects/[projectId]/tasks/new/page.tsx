import Link from 'next/link';

export default function NewTaskPage({ params }: { params: { workspaceId: string; projectId: string } }) {
  return (
    <div className="p-8 max-w-xl">
      <Link href={`/workspaces/${params.workspaceId}/projects/${params.projectId}/kanban`} className="text-xs text-slate-500 hover:underline">
        &larr; Back to Kanban Board
      </Link>
      <h1 className="text-2xl font-bold text-slate-900 mt-4 mb-6">Create New Task</h1>
      <form className="space-y-6 bg-white p-6 border rounded-xl">
        <div>
          <label className="block text-sm font-medium text-slate-700">Task Title</label>
          <input type="text" className="mt-1 block w-full rounded-md border border-slate-300 py-2 px-3 text-sm ring-1 ring-slate-100" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">Description</label>
          <textarea className="mt-1 block w-full rounded-md border border-slate-300 py-2 px-3 text-sm ring-1 ring-slate-100" rows={4} />
        </div>
        <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-md">
          Create Task
        </button>
      </form>
    </div>
  );
}
