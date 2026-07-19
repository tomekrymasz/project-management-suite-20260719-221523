export default function OnboardingPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-lg space-y-8 bg-white p-10 rounded-xl border border-slate-200 shadow-sm">
        <h2 className="text-center text-3xl font-extrabold text-slate-900">Welcome to ProManage!</h2>
        <p className="text-center text-slate-600">Let's set up your profile and configure your defaults.</p>
        <form className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-700">Choose your role</label>
            <select className="mt-1 block w-full rounded-md border-slate-300 py-2 px-3 ring-1 ring-slate-200">
              <option>Product Manager</option>
              <option>Software Engineer</option>
              <option>Team Lead</option>
              <option>Designer</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Preferred Workflow template</label>
            <select className="mt-1 block w-full rounded-md border-slate-300 py-2 px-3 ring-1 ring-slate-200">
              <option>Agile / Scrum Sprint Boards</option>
              <option>Simple Todo / Kanban Workflow</option>
              <option>Feature Roadmap Timeline</option>
            </select>
          </div>
          <button type="button" className="w-full bg-blue-600 text-white rounded-md py-2 font-medium">
            Finish Setup & Continue
          </button>
        </form>
      </div>
    </div>
  );
}
