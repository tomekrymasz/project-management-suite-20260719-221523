export default function AutomationsPage() {
  return (
    <div className="p-8 max-w-3xl">
      <h1 className="text-2xl font-bold text-slate-900 mb-2">Workspace Automation Rules</h1>
      <p className="text-slate-500 text-sm mb-6">Trigger automatic workspace updates to keep work moving instantly.</p>
      <div className="space-y-4">
        <div className="bg-white border rounded-xl p-5 flex justify-between items-center">
          <div>
            <span className="text-xs font-bold bg-blue-100 text-blue-800 py-0.5 px-2 rounded">Active</span>
            <h4 className="font-semibold text-slate-900 mt-2 text-sm">Auto Assign Milestone Creator</h4>
            <p className="text-xs text-slate-500">WHEN task is created &rarr; THEN auto assign the workspace owner.</p>
          </div>
          <button className="text-xs text-rose-600 hover:underline">Deactivate</button>
        </div>
      </div>
    </div>
  );
}
