export default function UserProfilePage() {
  return (
    <div className="p-8 max-w-md mx-auto">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">User Profile Settings</h1>
      <form className="space-y-4 bg-white p-6 border rounded-xl shadow-sm">
        <div>
          <label className="block text-sm font-medium text-slate-700">Display Name</label>
          <input type="text" className="mt-1 block w-full rounded border-slate-300 py-1.5 px-3 border text-sm" defaultValue="Sarah Owner" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">Email Address</label>
          <input type="email" disabled className="mt-1 block w-full rounded bg-slate-50 border-slate-300 py-1.5 px-3 border text-sm" defaultValue="owner@promanage.com" />
        </div>
        <button type="button" className="w-full bg-blue-600 text-white rounded py-2 font-medium">
          Save Settings
        </button>
      </form>
    </div>
  );
}
