import { sites } from '../lib/sites'
import SiteCard from '../components/SiteCard'
export default function WorldList(){
  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">World Heritage & Tourism Sites</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {sites.map(s=> <SiteCard key={s.id} site={s} />)}
      </div>
    </div>
  )
}
