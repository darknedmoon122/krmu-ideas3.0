import Link from 'next/link'
export default function SiteCard({ site }: any) {
  return (
    <article className="card">
      <img src={site.image} alt={site.title} className="w-full h-48 rounded-cover" />
      <h3 className="mt-3 font-semibold">{site.title}</h3>
      <p className="text-sm text-slate-600">{site.description.substring(0,160)}...</p>
      <div className="mt-3">
        <Link href={`/world/${site.id}`} className="text-blue-600">Read More</Link>
      </div>
    </article>
  )
}