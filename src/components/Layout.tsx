import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import { useScrollToTop } from '../hooks/useScrollToTop'

export default function Layout() {
  useScrollToTop()

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <Outlet />   {/* Renderiza a página da rota filha */}
      </main>
      <Footer />
    </div>
  )
}