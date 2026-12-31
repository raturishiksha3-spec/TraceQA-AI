import { Link } from 'react-router-dom'

/** Reusable feature card. The image prop accepts an image URL or an icon element. */
export default function Card({ title, description, image, imageAlt = '', action }) {
  return (
    <article className="flex min-h-52 flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
      {image && (
        <div className="mb-5 grid h-11 w-11 place-items-center rounded-lg bg-brand-50 text-lg font-semibold text-brand-700">
          {typeof image === 'string'
            ? <img src={image} alt={imageAlt} className="h-6 w-6 object-contain" />
            : image}
        </div>
      )}
      <h3 className="text-lg font-semibold text-ink">{title}</h3>
      <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{description}</p>
      {action && <Link className="mt-5 text-sm font-semibold text-brand-700 hover:underline" to={action.to}>{action.label} <span aria-hidden="true">→</span></Link>}
    </article>
  )
}
