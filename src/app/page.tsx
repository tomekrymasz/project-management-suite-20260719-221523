import Link from 'next/link';

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="flex items-center justify-between px-8 py-6 bg-white border-b border-slate-100">
        <span className="text-xl font-bold tracking-tight text-blue-600">ProManage</span>
        <div className="flex gap-4">
          <Link href="/login" className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-slate-900">
            Sign In
          </Link>
          <Link href="/signup" className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700">
            Get Started
          </Link>
        </div>
      </header>
      <main className="flex-1 flex flex-col items-center justify-center text-center px-4 max-w-4xl mx-auto py-20">
        <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl text-slate-900">
          The ultimate platform for <span className="text-blue-600">secure product engineering</span>
        </h1>
        <p className="mt-6 text-lg text-slate-600 max-w-2xl">
          Collaborate on high-performing Kanban boards, dynamic timelines, workflow templates, and interactive metrics dashboard tracking.
        </p>
        <div className="mt-10 flex gap-4">
          <Link href="/signup" className="px-6 py-3 font-semibold text-white bg-blue-600 rounded-lg shadow hover:bg-blue-700">
            Deploy Free Workspace
          </Link>
          <Link href="/login" className="px-6 py-3 font-semibold text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50">
            Request Enterprise Demo
          </Link>
        </div>
      </main>
    </div>
  );
}
