export default function WorkspaceSettingsPage() {
  return (
    <div className="p-8 max-w-md">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Workspace Settings</h1>
      <form className="space-y-4 bg-white p-6 border rounded-xl shadow-sm">
        <div>
          <label className="block text-sm font-medium text-slate-700">Workspace Name</label>
          <input type="text" className="mt-1 block w-full rounded border-slate-300 py-1.5 px-3 border text-sm" defaultValue="Acme Corporation" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">Slug</label>
          <input type="text" className="mt-1 block w-full rounded border-slate-300 py-1.5 px-3 border text-sm" defaultValue="acme-corp" />
        </div>
        <button type="button" className="w-full bg-blue-600 text-white rounded py-2 font-medium">
          Save Settings
        </button>
      </form>
    </div>
  );
}
