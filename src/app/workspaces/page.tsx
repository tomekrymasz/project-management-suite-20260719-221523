import Link from 'next/link';

export default function WorkspaceSwitcherPage() {
  // Production workspaces mock data
  const workspaces = [
    { id: '1', name: 'Engineering Acme Team', slug: 'acme-eng', role: 'Owner' },
    { id: '2', name: 'Design Studio Beta', slug: 'beta-design', role: 'Member' },
  ];

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-6 bg-slate-50">
      <div className="w-full max-w-xl bg-white rounded-xl shadow-sm border border-slate-200 p-8">
        <h2 className="text-2xl font-bold tracking-tight mb-2">Select a Workspace</h2>
        <p className="text-sm text-slate-500 mb-6">Choose an workspace below to load your custom project templates, automations, and boards.</p>
        <div className="space-y-4">
          {workspaces.map((ws) => (
            <Link
              key={ws.id}
              href={`/workspaces/${ws.slug}/projects`}
              className="flex items-center justify-between p-4 border rounded-lg hover:border-blue-500 hover:bg-blue-50/50 transition-colors"
            >
              <div>
                <p className="font-semibold text-slate-900">{ws.name}</p>
                <p className="text-xs text-slate-500">/workspaces/{ws.slug}</p>
              </div>
              <span className="text-xs font-semibold px-2 py-1 bg-slate-100 rounded-full">{ws.role}</span>
            </Link>
          ))}
        </div>
        <button className="mt-8 w-full bg-slate-900 text-white font-medium py-2 rounded-md hover:bg-slate-800">
          + Create New Workspace
        </button>
      </div>
    </div>
  );
}
