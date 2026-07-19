import Link from 'next/link';

export default function WorkspaceLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { workspaceId: string };
}) {
  return (
    <div className="flex h-screen bg-slate-100">
      {/* Sidebar navigation */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col justify-between">
        <div className="p-6">
          <div className="text-xl font-bold tracking-tight mb-8">ProManage</div>
          <nav className="space-y-2">
            <Link href={`/workspaces/${params.workspaceId}/projects`} className="block py-2 px-3 rounded hover:bg-slate-800 text-sm">
              Projects
            </Link>
            <Link href={`/workspaces/${params.workspaceId}/members`} className="block py-2 px-3 rounded hover:bg-slate-800 text-sm">
              Team Members
            </Link>
            <Link href={`/workspaces/${params.workspaceId}/automations`} className="block py-2 px-3 rounded hover:bg-slate-800 text-sm">
              Automation Rules
            </Link>
            <Link href={`/workspaces/${params.workspaceId}/templates`} className="block py-2 px-3 rounded hover:bg-slate-800 text-sm">
              SaaS Templates
            </Link>
            <Link href={`/workspaces/${params.workspaceId}/reports`} className="block py-2 px-3 rounded hover:bg-slate-800 text-sm">
              Reporting Dashboard
            </Link>
            <Link href={`/workspaces/${params.workspaceId}/settings`} className="block py-2 px-3 rounded hover:bg-slate-800 text-sm">
              Workspace Settings
            </Link>
            <Link href={`/workspaces/${params.workspaceId}/billing`} className="block py-2 px-3 rounded hover:bg-slate-800 text-sm">
              Billing
            </Link>
          </nav>
        </div>
        <div className="p-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
          <span>Active: {params.workspaceId}</span>
          <Link href="/workspaces" className="hover:underline">Switch</Link>
        </div>
      </aside>
      <main className="flex-1 overflow-y-auto">{children}</main>
    </div>
  );
}
