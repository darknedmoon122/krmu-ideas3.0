import './globals.css'
import Header from '../components/Header'
import Footer from '../components/Footer'

export const metadata = { title: 'Tourism & Heritage — World 360', description: 'World heritage sites with 360 viewer and descriptions.' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main className="container py-8">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
