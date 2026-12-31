import { useState } from 'react'
import { requirements } from '../data/demoData.js'

export default function Requirements() {
  const [query, setQuery] = useState('')
  const filtered = requirements.filter(r => `${r.id} ${r.title}`.toLowerCase().includes(query.toLowerCase().trim()))

  return (
    <section className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-12">
      <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">Requirements Management</h1>
      <p className="mt-2 text-slate-600">Review and organise software requirements for your project.</p>
      <div className="mt-7 rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="min-w-0">
            <p className="text-sm font-semibold text-slate-600">Project</p>
            <p className="mt-2 font-medium text-ink">Atlas Workspace</p>
          </div>
          <div className="w-full sm:w-72">
            <label htmlFor="search-requirements" className="block text-sm font-semibold text-slate-700">Search requirements</label>
            <input id="search-requirements" className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm" placeholder="Search by ID or title" value={query} onChange={e => setQuery(e.target.value)} />
          </div>
        </div>
        <div className="mb-3 mt-6 flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-lg font-semibold text-ink">Project requirements</h2>
          <span className="text-xs text-slate-500">{filtered.length} of {requirements.length} sample records</span>
        </div>
        {filtered.length ? (
          <>
            <div className="hidden overflow-hidden rounded-lg border border-slate-200 md:block">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-100 text-xs uppercase tracking-wide text-slate-600"><tr><th className="p-3">ID</th><th className="p-3">Title</th><th className="p-3">Priority</th><th className="p-3">Status</th></tr></thead>
                <tbody className="divide-y divide-slate-100">
                  {filtered.map(r => <tr key={r.id}><td className="p-3 font-medium text-slate-600">{r.id}</td><td className="p-3 font-medium">{r.title}</td><td className="p-3">{r.priority}</td><td className="p-3"><span className="rounded-full bg-slate-100 px-2 py-1 text-xs font-medium">{r.status}</span></td></tr>)}
                </tbody>
              </table>
            </div>
            <ul className="divide-y divide-slate-100 rounded-lg border border-slate-200 md:hidden">
              {filtered.map(r => <li className="p-3" key={r.id}><div className="flex flex-wrap justify-between gap-2 text-xs text-slate-500"><span>{r.id} · {r.priority}</span><span>{r.status}</span></div><p className="mt-2 font-medium">{r.title}</p></li>)}
            </ul>
          </>
        ) : <p className="rounded-lg bg-slate-50 p-6 text-center text-sm text-slate-600">No requirements match your search.</p>}
        <p className="mt-4 text-xs leading-5 text-slate-500">Frontend preview only. Creating and editing requirements will be available after backend integration.</p>
      </div>
    </section>
  )
}
