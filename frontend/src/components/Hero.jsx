import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-12 pt-14 text-center sm:px-8 sm:pb-16 sm:pt-20">
      <p className="text-sm font-semibold uppercase tracking-widest text-brand-700">Software quality assurance</p>
      <h1 className="mx-auto mt-4 max-w-4xl text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl lg:text-6xl">
        AI-powered software testing
      </h1>
      <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
        Generate test cases from requirements, organise testing activities and keep track of defects in one workspace.
      </p>
      <Link to="/dashboard" className="mt-8 inline-flex items-center justify-center gap-2 rounded-lg bg-brand-700 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-600">
        Get started <span aria-hidden="true">→</span>
      </Link>
    </section>
  )
}
