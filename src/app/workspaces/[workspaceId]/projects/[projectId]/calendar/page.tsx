export default function CalendarPage() {
  const days = Array.from({ length: 31 }, (_, i) => i + 1);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-slate-900 mb-2">Project Calendar</h1>
      <p className="text-slate-500 text-sm mb-6">Coordinate deadlines and visual calendar sprints across your team calendars.</p>
      <div className="bg-white border rounded-xl overflow-hidden shadow-sm">
        <div className="grid grid-cols-7 bg-slate-50 border-b text-center text-xs font-semibold py-3 text-slate-500 uppercase">
          <span>Sun</span>
          <span>Mon</span>
          <span>Tue</span>
          <span>Wed</span>
          <span>Thu</span>
          <span>Fri</span>
          <span>Sat</span>
        </div>
        <div className="grid grid-cols-7 border-collapse min-h-[400px]">
          {days.map((day) => (
            <div key={day} className="border-r border-b p-2 min-h-[80px] flex flex-col justify-between">
              <span className="text-xs font-semibold text-slate-400">{day}</span>
              {day === 15 && (
                <div className="bg-blue-100 text-blue-800 text-[10px] font-semibold px-1 py-0.5 rounded truncate">
                  Database Migration due
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
