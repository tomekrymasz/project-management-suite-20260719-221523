import Link from 'next/link';

export default function KanbanBoardPage({ params }: { params: { workspaceId: string; projectId: string } }) {
  const columns = [
    {
      id: 'todo',
      title: 'To Do',
      tasks: [{ id: '1', title: 'Connect local container Postgres instance to project.' }],
    },
    {
      id: 'progress',
      title: 'In Progress',
      tasks: [{ id: '2', title: 'Write tests for the server action workflows.' }],
    },
    {
      id: 'done',
      title: 'Done',
      tasks: [{ id: '3', title: 'Draft schema.prisma entity definitions.' }],
    },
  ];

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Task Board</h1>
          <p className="text-slate-500 text-sm">Drag-and-drop workflow status tracker.</p>
        </div>
        <Link
          href={`/workspaces/${params.workspaceId}/projects/${params.projectId}/tasks/new`}
          className="bg-blue-600 text-white font-medium py-2 px-4 rounded hover:bg-blue-700 text-sm"
        >
          + Add New Task
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {columns.map((col) => (
          <div key={col.id} className="bg-slate-50 p-4 rounded-xl border border-slate-200">
            <h3 className="font-semibold text-slate-900 mb-4 flex items-center justify-between">
              <span>{col.title}</span>
              <span className="text-xs bg-slate-200 px-2 py-0.5 rounded-full text-slate-700">{col.tasks.length}</span>
            </h3>
            <div className="space-y-3">
              {col.tasks.map((task) => (
                <Link
                  key={task.id}
                  href={`/workspaces/${params.workspaceId}/projects/${params.projectId}/tasks/${task.id}`}
                  className="block p-4 bg-white border border-slate-100 rounded-lg shadow-sm hover:shadow-md transition-shadow"
                >
                  <p className="text-sm font-medium text-slate-800">{task.title}</p>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
