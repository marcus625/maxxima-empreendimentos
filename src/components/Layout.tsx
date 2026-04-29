import { Outlet } from 'react-router-dom'
import { Header } from './Header'
import { Footer } from './Footer'
import { WhatsAppButton } from './ui/whatsapp-button'

export default function Layout() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground font-sans">
      <Header />
      <main className="flex-1 w-full overflow-hidden">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}
