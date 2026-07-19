import Link from 'next/link';

export default function ProjectListPage({ params }: { params: { workspaceId: string } }) {
  const projects = [
    { id: '1', name: 'Product Revamp v2', desc: 'Migration of central dashboard flow to React Server Components.' },
    { id: '2', name: 'Global API Gateways', desc: 'Infrastructure microservices routing optimization.' },
  ];

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Projects</h1>
          <p className="text-sm text-slate-500">Manage tasks and track pipelines within your teams.</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-md text-sm">
          New Project
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((proj) => (
          <div key={proj.id} className="p-6 bg-white border rounded-xl hover:shadow-sm transition-all flex flex-col justify-between">
            <div>
              <h3 className="font-bold text-slate-900 text-lg">{proj.name}</h3>
              <p className="text-slate-500 text-sm mt-1">{proj.desc}</p>
            </div>
            <div className="mt-6 flex gap-4">
              <Link href={`/workspaces/${params.workspaceId}/projects/${proj.id}`} className="text-xs font-semibold text-blue-600 hover:underline">
                Overview
              </Link>
              <Link href={`/workspaces/${params.workspaceId}/projects/${proj.id}/kanban`} className="text-xs font-semibold text-blue-600 hover:underline">
                Kanban
              </Link>
              <Link href={`/workspaces/${params.workspaceId}/projects/${proj.id}/gantt`} className="text-xs font-semibold text-blue-600 hover:underline">
                Timeline / Gantt
              </Link>
              <Link href={`/workspaces/${params.workspaceId}/projects/${proj.id}/calendar`} className="text-xs font-semibold text-blue-600 hover:underline">
                Calendar View
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
