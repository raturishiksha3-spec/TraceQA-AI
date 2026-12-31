import Card from '../components/Card.jsx'
import Hero from '../components/Hero.jsx'

const features = [
  { title: 'AI test cases', description: 'Plan positive, negative and edge-case tests from written software requirements.', image: <span aria-hidden="true">✦</span>, action: { label: 'View workspace', to: '/dashboard' } },
  { title: 'Requirements', description: 'Organise requirements by project, priority and status, with consistent identifiers.', image: <span aria-hidden="true">≡</span>, action: { label: 'View requirements', to: '/requirements' } },
  { title: 'Defect tracking', description: 'Review test outcomes and monitor defects linked to testing progress.', image: <span aria-hidden="true">⚑</span>, action: { label: 'View dashboard', to: '/dashboard' } },
]

export default function Home() {
  return (
    <>
      <Hero />
      <section className="mx-auto max-w-6xl px-5 pb-14 sm:px-8 sm:pb-20" aria-labelledby="features-title">
        <h2 id="features-title" className="text-2xl font-bold tracking-tight text-ink">Key features</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(feature => <Card key={feature.title} {...feature} />)}
        </div>
      </section>
    </>
  )
}
