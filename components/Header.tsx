import Link from 'next/link'
export default function Header(){ return (
  <header className="bg-white shadow">
    <div className="container flex items-center justify-between py-4">
      <Link href="/" className="font-bold text-xl">Tourism & Heritage</Link>
      <nav className="flex gap-4">
        <Link href="/world">World Sites</Link>
      </nav>
    </div>
  </header>
)}