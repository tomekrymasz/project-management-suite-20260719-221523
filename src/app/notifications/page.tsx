export default function NotificationsPage() {
  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Notifications</h1>
      <div className="space-y-4">
        <div className="bg-white border p-4 rounded-xl flex items-start gap-3">
          <div className="w-2 h-2 bg-blue-600 rounded-full mt-1.5" />
          <div>
            <p className="text-sm font-medium text-slate-800">Sarah Owner invited you to Acme Corporation</p>
            <p className="text-xs text-slate-400 mt-1">2 hours ago</p>
          </div>
        </div>
      </div>
    </div>
  );
}
