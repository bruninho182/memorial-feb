import { Link } from 'react-router-dom'
import { Shield, Heart, Github } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-militar-950 text-feb-300 border-t-2 border-dourado-700">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Coluna 1 */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Shield className="w-8 h-8 text-dourado-500" />
              <span className="font-display text-xl font-bold text-dourado-300">
                MEMORIAL FEB
              </span>
            </div>
            <p className="text-sm leading-relaxed text-feb-400">
              Preservando a memória dos brasileiros que lutaram na Campanha da Itália durante a Segunda Guerra Mundial.
            </p>
          </div>

          {/* Coluna 2 */}
          <div>
            <h3 className="font-display text-dourado-400 font-semibold mb-3 text-lg">Navegação</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-dourado-300 transition-colors">Início</Link></li>
              <li><Link to="/timeline" className="hover:text-dourado-300 transition-colors">Linha do Tempo</Link></li>
              <li><Link to="/mapa" className="hover:text-dourado-300 transition-colors">Mapa da Campanha</Link></li>
              <li><Link to="/sobre" className="hover:text-dourado-300 transition-colors">Sobre o Projeto</Link></li>
            </ul>
          </div>

          {/* Coluna 3 */}
          <div>
            <h3 className="font-display text-dourado-400 font-semibold mb-3 text-lg">Salas do Museu</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/batalhas" className="hover:text-dourado-300 transition-colors">Batalhas</Link></li>
              <li><Link to="/pracinhas" className="hover:text-dourado-300 transition-colors">Pracinhas</Link></li>
              <li><Link to="/personagens" className="hover:text-dourado-300 transition-colors">Personagens</Link></li>
              <li><Link to="/equipamentos" className="hover:text-dourado-300 transition-colors">Equipamentos</Link></li>
              <li><Link to="/armamentos" className="hover:text-dourado-300 transition-colors">Armamentos</Link></li>
              <li><Link to="/veiculos" className="hover:text-dourado-300 transition-colors">Veículos</Link></li>
            </ul>
          </div>

          {/* Coluna 4 */}
          <div>
            <h3 className="font-display text-dourado-400 font-semibold mb-3 text-lg">Informações</h3>
            <p className="text-sm text-feb-400 leading-relaxed mb-4">
              Este projeto é independente e possui finalidade educativa e histórica. 
              Todas as informações são baseadas em fontes documentadas.
            </p>
            <div className="flex items-center gap-2 text-sm text-feb-500">
              <Heart className="w-4 h-4 text-red-400" />
              <span>Em memória dos pracinhas</span>
            </div>
          </div>
        </div>

        {/* Linha de créditos */}
        <div className="mt-10 pt-6 border-t border-militar-800 text-center text-xs text-feb-500 space-y-2">
          <p>© {new Date().getFullYear()} Memorial Digital da FEB — Projeto educativo independente.</p>
          <p>"Não deixar que a memória dos pracinhas seja esquecida."</p>
          <p className="flex items-center justify-center gap-2">
            Desenvolvido por
            <a 
              href="https://github.com/bruninho182" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-dourado-400 hover:text-dourado-300 transition-colors font-medium"
            >
              <Github className="w-4 h-4" />
              Bruno Ferreira
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}