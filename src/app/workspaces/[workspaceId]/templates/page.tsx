export default function TemplatesPage() {
  return (
    <div className="p-8 max-w-3xl">
      <h1 className="text-2xl font-bold text-slate-900 mb-2">Project Templates</h1>
      <p className="text-slate-500 text-sm mb-6">Create standardized board layouts, statuses, and card configurations.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 bg-white border rounded-xl flex flex-col justify-between">
          <div>
            <h4 className="font-bold text-slate-900 text-base">Standard Agile Sprint</h4>
            <p className="text-xs text-slate-500 mt-2">Includes Backlog, Selected, In-Progress, QA, Done.</p>
          </div>
          <button className="mt-6 text-xs font-semibold text-blue-600 text-left hover:underline">Apply Template</button>
        </div>
      </div>
    </div>
  );
}
