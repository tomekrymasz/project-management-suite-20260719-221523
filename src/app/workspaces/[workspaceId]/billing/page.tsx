export default function BillingPage() {
  return (
    <div className="p-8 max-w-3xl">
      <h1 className="text-2xl font-bold text-slate-900 mb-2">Billing & Subscription</h1>
      <p className="text-slate-500 text-sm mb-6">Manage workspace tier subscription levels and payments details.</p>
      <div className="bg-white border rounded-xl p-6 flex justify-between items-center shadow-sm">
        <div>
          <span className="text-xs uppercase font-extrabold bg-blue-100 text-blue-800 px-2 py-0.5 rounded">Pro Tier</span>
          <h3 className="font-bold text-slate-900 text-lg mt-2">Acme Corporation Subscription</h3>
          <p className="text-sm text-slate-500 mt-1">Next bill date: August 19th, 2026. Auto-renewal active.</p>
        </div>
        <button className="bg-slate-900 text-white py-2 px-4 rounded text-sm font-medium">
          Manage in Stripe
        </button>
      </div>
    </div>
  );
}
