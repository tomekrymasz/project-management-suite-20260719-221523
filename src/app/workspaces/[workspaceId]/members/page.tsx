import Link from 'next/link';

export default function MembersPage({ params }: { params: { workspaceId: string } }) {
  const members = [
    { name: 'Sarah Owner', email: 'owner@promanage.com', role: 'Owner' },
    { name: 'Alex Admin', email: 'admin@promanage.com', role: 'Admin' },
    { name: 'John Member', email: 'member@promanage.com', role: 'Member' },
  ];

  return (
    <div className="p-8 max-w-3xl">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Team Workspace Members</h1>
          <p className="text-sm text-slate-500">Manage and coordinate workspace roles and invitation states.</p>
        </div>
        <Link
          href={`/workspaces/${params.workspaceId}/invitations`}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded text-sm"
        >
          + Invite Member
        </Link>
      </div>
      <div className="bg-white border rounded-xl shadow-sm divide-y">
        {members.map((m, idx) => (
          <div key={idx} className="p-4 flex items-center justify-between">
            <div>
              <p className="font-semibold text-slate-800 text-sm">{m.name}</p>
              <p className="text-xs text-slate-500">{m.email}</p>
            </div>
            <span className="text-xs font-semibold uppercase text-slate-600">{m.role}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
