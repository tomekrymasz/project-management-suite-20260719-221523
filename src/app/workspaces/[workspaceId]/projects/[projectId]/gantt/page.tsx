export default function GanttChartPage() {
  const milestones = [
    { id: 1, title: 'Database Migration setup', start: 'Jul 01', end: 'Jul 10', percent: 100 },
    { id: 2, title: 'Backend JWT configuration', start: 'Jul 11', end: 'Jul 20', percent: 60 },
    { id: 3, title: 'Client interface component mock', start: 'Jul 21', end: 'Aug 05', percent: 10 },
  ];

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-slate-900 mb-2">Project Gantt Timeline</h1>
      <p className="text-slate-500 text-sm mb-6">Interactive timeline tracking system to avoid pipeline blocker bottlenecks.</p>
      <div className="bg-white border rounded-xl overflow-hidden shadow-sm">
        <div className="grid grid-cols-4 bg-slate-50 p-4 border-b text-xs font-semibold text-slate-500 uppercase">
          <span>Milestone Activity</span>
          <span>Start Date</span>
          <span>Target End Date</span>
          <span>Progress Bar</span>
        </div>
        <div className="divide-y">
          {milestones.map((m) => (
            <div key={m.id} className="grid grid-cols-4 p-4 items-center text-sm">
              <span className="font-semibold text-slate-800">{m.title}</span>
              <span>{m.start}</span>
              <span>{m.end}</span>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div className="bg-blue-600 h-full" style={{ width: `${m.percent}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
