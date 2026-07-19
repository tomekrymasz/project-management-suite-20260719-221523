export default function AdminPanelPage() {
  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Platform Admin Panel</h1>
        <p className="text-slate-500">Global control panel for platform metrics, user access levels, and security posture auditing.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 border rounded-xl">
          <p className="text-xs text-slate-400 font-bold uppercase">Total Workspaces</p>
          <p className="text-2xl font-bold mt-1">4,286</p>
        </div>
        <div className="bg-white p-6 border rounded-xl">
          <p className="text-xs text-slate-400 font-bold uppercase">Active Webhooks</p>
          <p className="text-2xl font-bold mt-1">11,209</p>
        </div>
        <div className="bg-white p-6 border rounded-xl">
          <p className="text-xs text-slate-400 font-bold uppercase">Audit Log Count</p>
          <p className="text-2xl font-bold mt-1">456,812</p>
        </div>
      </div>
    </div>
  );
}
