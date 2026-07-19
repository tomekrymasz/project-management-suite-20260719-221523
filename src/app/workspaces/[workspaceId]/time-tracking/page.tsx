export default function TimeTrackingPage() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-slate-900 mb-2">Time Tracking</h1>
      <p className="text-slate-500 text-sm mb-6">Record, review, and evaluate workspace logged production hours.</p>
      <div className="bg-white border rounded-xl p-6 mb-8 max-w-2xl">
        <h3 className="font-semibold text-slate-900 mb-4">Start Time Tracker</h3>
        <div className="flex gap-4">
          <input type="text" placeholder="What task are you executing currently?" className="flex-1 rounded border-slate-300 py-1.5 px-3 border" />
          <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded text-sm font-medium">
            Start Timer
          </button>
        </div>
      </div>
    </div>
  );
}
