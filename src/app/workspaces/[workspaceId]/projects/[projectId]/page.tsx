export default function ProjectOverviewPage({ params }: { params: { projectId: string } }) {
  return (
    <div className="p-8 max-w-4xl">
      <div className="mb-6">
        <h1 className="text-3xl font-extrabold text-slate-900">SaaS Platform Redesign</h1>
        <p className="text-slate-500 mt-2">Overall progress and active status of the team milestones.</p>
      </div>
      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 border rounded-lg">
          <p className="text-xs text-slate-400 font-semibold uppercase">Velocity</p>
          <p className="text-2xl font-bold mt-1">86%</p>
        </div>
        <div className="bg-white p-6 border rounded-lg">
          <p className="text-xs text-slate-400 font-semibold uppercase">Pending Tasks</p>
          <p className="text-2xl font-bold mt-1">12 Tasks</p>
        </div>
        <div className="bg-white p-6 border rounded-lg">
          <p className="text-xs text-slate-400 font-semibold uppercase">Logged Hours</p>
          <p className="text-2xl font-bold mt-1">45.2 Hrs</p>
        </div>
      </div>
      <div className="bg-white border rounded-xl p-6">
        <h3 className="font-bold text-slate-900 mb-4">Milestone Tracker</h3>
        <p className="text-sm text-slate-600">The next sprint release cycle is scheduled for August 15th, 2026.</p>
      </div>
    </div>
  );
}
