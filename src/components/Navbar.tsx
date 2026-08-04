import { useState, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Shield, ChevronDown } from 'lucide-react'
import { cn } from '../utils/cn'

const navLinks = [
  { to: '/', label: 'Início' },
  {
    label: 'Salas',
    sublinks: [
      { to: '/timeline', label: 'Linha do Tempo' },
      { to: '/mapa', label: 'Mapa da Campanha' },
      { to: '/batalhas', label: 'Batalhas' },
      { to: '/pracinhas', label: 'Pracinhas' },
      { to: '/personagens', label: 'Personagens' },
      { to: '/equipamentos', label: 'Equipamentos' },
      { to: '/armamentos', label: 'Armamentos' },
      { to: '/veiculos', label: 'Veículos' },
    ],
  },
  {
    label: 'Arquivo',
    sublinks: [
      { to: '/arquivo', label: 'Visão Geral' },
      { to: '/documentos', label: 'Documentos' },
      { to: '/cartas', label: 'Cartas' },
      { to: '/fotografias', label: 'Fotografias' },
      { to: '/jornais', label: 'Jornais' },
      { to: '/biblioteca', label: 'Biblioteca' },
    ],
  },
  { to: '/pesquisa', label: 'Pesquisa' },
  { to: '/sobre', label: 'Sobre' },
]

export default function Navbar() {
  const [menuAberto, setMenuAberto] = useState(false)
  const [submenuAberto, setSubmenuAberto] = useState<string | null>(null)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const location = useLocation()

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/'
    return location.pathname.startsWith(path)
  }

  const isSubActive = (sublinks: { to: string; disponivel?: boolean }[]) =>
    sublinks.some(sub => location.pathname.startsWith(sub.to))

  // Atraso para fechar submenu (evita fechar acidentalmente)
  const handleMouseEnter = (label: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    setSubmenuAberto(label)
  }

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setSubmenuAberto(null)
    }, 150) // 150ms de atraso
  }

  return (
    <header className="sticky top-0 z-50 bg-militar-900 text-pergaminho shadow-xl border-b-2 border-dourado-600">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-3 group"
            onClick={() => setMenuAberto(false)}
          >
            <div className="w-10 h-10 bg-dourado-600 rounded-full flex items-center justify-center
                          group-hover:bg-dourado-500 transition-colors">
              <Shield className="w-5 h-5 text-militar-900" />
            </div>
            <div className="hidden sm:block">
              <span className="font-display text-lg font-bold tracking-wide text-dourado-300">
                MEMORIAL FEB
              </span>
              <p className="text-xs text-feb-300 -mt-1">1944 — 1945</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) =>
              link.sublinks ? (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => handleMouseEnter(link.label)}
                  onMouseLeave={handleMouseLeave}
                >
                  <button
                    className={cn(
                      'flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium transition-colors',
                      'hover:bg-militar-700 hover:text-dourado-300',
                      (submenuAberto === link.label || isSubActive(link.sublinks)) && 'bg-militar-700 text-dourado-300'
                    )}
                  >
                    {link.label}
                    <ChevronDown className="w-3.5 h-3.5" />
                  </button>
                  {submenuAberto === link.label && (
                    <div
                      className="absolute top-full left-0 pt-0 w-64 bg-militar-800 border border-militar-600
                                rounded-lg shadow-2xl py-2 animate-fade-in z-50"
                      onMouseEnter={() => handleMouseEnter(link.label)}
                      onMouseLeave={handleMouseLeave}
                    >
                      {link.sublinks.map((sub) => (
                        <Link
                          key={sub.to}
                          to={sub.disponivel !== false ? sub.to : '#'}
                          onClick={(e) => {
                            if (sub.disponivel === false) e.preventDefault()
                            setSubmenuAberto(null)
                          }}
                          className={cn(
                            'block px-4 py-2 text-sm hover:bg-militar-700 hover:text-dourado-300 transition-colors',
                            isActive(sub.to) && 'text-dourado-400 bg-militar-700/50 font-medium',
                            sub.disponivel === false && 'opacity-50 cursor-not-allowed italic'
                          )}
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.to}
                  to={link.to}
                  className={cn(
                    'px-3 py-2 rounded-md text-sm font-medium transition-colors',
                    'hover:bg-militar-700 hover:text-dourado-300',
                    isActive(link.to) && 'text-dourado-400 bg-militar-700/50'
                  )}
                >
                  {link.label}
                </Link>
              )
            )}
          </nav>

          {/* Botão Iniciar Visita */}
          <Link
            to="/visita-guiada"
            className="hidden md:inline-flex botao-dourado text-sm px-4 py-2"
          >
            INICIAR VISITA
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuAberto(!menuAberto)}
            className="lg:hidden p-2 rounded-md hover:bg-militar-700 transition-colors"
            aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuAberto}
          >
            {menuAberto ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {menuAberto && (
          <nav className="lg:hidden pb-4 border-t border-militar-700 mt-2 pt-3 animate-fade-in">
            {navLinks.map((link) =>
              link.sublinks ? (
                <div key={link.label} className="mb-2">
                  <span className="block px-3 py-2 text-sm font-semibold text-dourado-400 uppercase tracking-wider">
                    {link.label}
                  </span>
                  {link.sublinks.map((sub) => (
                    <Link
                      key={sub.to}
                      to={sub.disponivel !== false ? sub.to : '#'}
                      onClick={(e) => {
                        if (sub.disponivel === false) e.preventDefault()
                        else setMenuAberto(false)
                      }}
                      className={cn(
                        'block pl-6 pr-3 py-2 text-sm hover:bg-militar-700 transition-colors rounded-md',
                        isActive(sub.to) && 'text-dourado-400 font-medium',
                        sub.disponivel === false && 'opacity-50 italic'
                      )}
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>
              ) : (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMenuAberto(false)}
                  className={cn(
                    'block px-3 py-2 text-sm hover:bg-militar-700 transition-colors rounded-md',
                    isActive(link.to) && 'text-dourado-400 font-medium'
                  )}
                >
                  {link.label}
                </Link>
              )
            )}
            <Link
              to="/visita-guiada"
              onClick={() => setMenuAberto(false)}
              className="block mt-3 mx-3 text-center botao-dourado"
            >
              INICIAR VISITA
            </Link>
          </nav>
        )}
      </div>
    </header>
  )
}