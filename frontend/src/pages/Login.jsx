import { useState } from 'react'

export default function Login() {
  const [message, setMessage] = useState('')
  function handleSubmit(event) {
    event.preventDefault()
    setMessage('This is a frontend preview. Authentication is not connected yet.')
    event.currentTarget.reset()
  }

  return (
    <section className="mx-auto max-w-lg px-5 py-12 sm:px-8 sm:py-16">
      <h1 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">Login</h1>
      <p className="mt-3 text-center text-slate-600">Access your TraceQA AI workspace.</p>
      <form onSubmit={handleSubmit} className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h2 className="text-xl font-semibold">Account access</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">Demo form for the frontend skeleton. Use fictional details only.</p>
        <label htmlFor="email" className="mt-6 block text-sm font-medium">Email</label>
        <input id="email" type="email" placeholder="tester@example.com" required className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-3 text-sm" />
        <label htmlFor="password" className="mt-5 block text-sm font-medium">Password</label>
        <input id="password" type="password" placeholder="Enter a demo password" required autoComplete="off" className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-3 text-sm" />
        <button className="mt-6 w-full rounded-lg bg-brand-700 px-4 py-3 text-sm font-semibold text-white hover:bg-brand-600" type="submit">Log in</button>
        {message && <p role="status" className="mt-4 rounded-lg bg-brand-50 p-3 text-sm leading-6 text-brand-700">{message}</p>}
        <p className="mt-5 border-t border-slate-100 pt-4 text-center text-xs text-slate-500">Sign up and assigned account roles will be added during authentication development.</p>
      </form>
    </section>
  )
}
