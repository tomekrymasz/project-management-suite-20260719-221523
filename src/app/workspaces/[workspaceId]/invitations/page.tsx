export default function InvitationPage() {
  return (
    <div className="p-8 max-w-md">
      <h1 className="text-2xl font-bold text-slate-900 mb-2">Invite New Members</h1>
      <p className="text-slate-500 text-sm mb-6">Send email invitations to new developers and workspace visual project managers.</p>
      <form className="space-y-4 bg-white p-6 border rounded-xl shadow-sm">
        <div>
          <label className="block text-sm font-medium text-slate-700">Recipient Email</label>
          <input type="email" className="mt-1 block w-full rounded border-slate-300 py-1.5 px-3 border text-sm" placeholder="dev@promanage.com" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">Select Access Level / Role</label>
          <select className="mt-1 block w-full rounded border border-slate-300 py-2 px-3 text-sm">
            <option>Member</option>
            <option>Admin</option>
            <option>Viewer</option>
          </select>
        </div>
        <button type="button" className="w-full bg-blue-600 text-white rounded py-2 font-medium">
          Send Invitation Link
        </button>
      </form>
    </div>
  );
}
