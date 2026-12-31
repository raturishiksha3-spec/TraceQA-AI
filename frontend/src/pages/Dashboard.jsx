import { Link } from 'react-router-dom'
import { testCases } from '../data/demoData.js'

const metrics = [
  { label: 'Requirements', value: 48, context: 'Across the project' },
  { label: 'Test cases', value: 126, context: 'Linked to requirements' },
  { label: 'Open defects', value: 7, context: 'Awaiting resolution' },
]

export default function Dashboard() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-12">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">QA Dashboard</h1>
          <p className="mt-2 text-slate-600">Overview of testing activities for Atlas Workspace.</p>
        </div>
        <Link to="/requirements" className="rounded-lg border border-brand-700 px-4 py-2.5 text-sm font-semibold text-brand-700 hover:bg-brand-50">View requirements →</Link>
      </div>
      <p className="mt-4 text-xs font-medium text-slate-500">Illustrative sample data for the frontend demo</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        {metrics.map(metric => (
          <div key={metric.label} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-medium text-slate-600">{metric.label}</p>
            <p className="mt-2 text-4xl font-bold tracking-tight text-brand-700">{metric.value}</p>
            <p className="mt-2 text-xs text-slate-500">{metric.context}</p>
          </div>
        ))}
      </div>
      <article className="mt-5 rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-semibold text-ink">Requirement coverage</h2>
          <span className="font-bold text-brand-700">75%</span>
        </div>
        <p className="mt-1 text-sm text-slate-600">36 of 48 requirements have at least one linked test case.</p>
        <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-slate-100" role="progressbar" aria-label="Requirement coverage" aria-valuenow={75} aria-valuemin={0} aria-valuemax={100}>
          <div className="h-full w-3/4 rounded-full bg-brand-600" />
        </div>
      </article>
      <h2 className="mb-3 mt-8 text-xl font-bold text-ink">Recent test cases</h2>
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="hidden md:block">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-100 text-xs font-semibold uppercase tracking-wide text-slate-600">
              <tr><th className="p-4">Test ID</th><th className="p-4">Test case</th><th className="p-4">Requirement</th><th className="p-4">Status</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {testCases.map(test => <tr key={test.id}><td className="p-4 font-medium text-slate-600">{test.id}</td><td className="p-4 font-medium">{test.title}</td><td className="p-4 text-slate-600">{test.requirement}</td><td className="p-4"><Status status={test.status} /></td></tr>)}
            </tbody>
          </table>
        </div>
        <ul className="divide-y divide-slate-100 md:hidden">
          {testCases.map(test => <li key={test.id} className="p-4"><div className="flex items-center justify-between gap-2"><span className="text-xs font-medium text-slate-500">{test.id} · {test.requirement}</span><Status status={test.status} /></div><p className="mt-2 font-medium">{test.title}</p></li>)}
        </ul>
      </div>
    </section>
  )
}

function Status({ status }) {
  const colors = status === 'Passed' ? 'bg-brand-50 text-brand-700' : status === 'Failed' ? 'bg-red-50 text-red-700' : 'bg-slate-100 text-slate-600'
  return <span className={`inline-block rounded-full px-2.5 py-1 text-xs font-semibold ${colors}`}>{status}</span>
}
