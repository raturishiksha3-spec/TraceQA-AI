import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 py-6 text-sm text-slate-600 sm:flex-row sm:items-center sm:px-8">
        <p>© 2026 TraceQA AI</p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <Link to="/" className="hover:text-brand-700">Home</Link>
          <Link to="/dashboard" className="hover:text-brand-700">Workspace</Link>
          <a href="https://github.com/raturishiksha3-spec/TraceQA-AI" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-brand-700">
            <span aria-hidden="true" className="grid h-6 w-6 place-items-center rounded-full bg-slate-800 text-[10px] font-bold text-white">GH</span> GitHub
          </a>
        </div>
      </div>
    </footer>
  )
}
