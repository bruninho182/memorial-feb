import { Link } from 'react-router-dom'
import { LucideIcon, ArrowRight } from 'lucide-react'

interface RoomCardProps {
  titulo: string
  descricao: string
  icone: LucideIcon
  to: string
  numero: number
  disponivel?: boolean
}

export default function RoomCard({ titulo, descricao, icone: Icone, to, numero, disponivel = true }: RoomCardProps) {
  const Conteudo = () => (
    <div className={`card-museu p-6 flex flex-col h-full group cursor-pointer
                    ${!disponivel ? 'opacity-60 cursor-not-allowed' : 'hover:-translate-y-1'}`}>
      {/* Número da sala */}
      <span className="text-dourado-500 font-mono text-sm mb-3">Sala {numero}</span>

      {/* Ícone */}
      <div className="w-12 h-12 bg-militar-100 rounded-lg flex items-center justify-center mb-4
                    group-hover:bg-dourado-100 transition-colors">
        <Icone className="w-6 h-6 text-militar-700 group-hover:text-dourado-700 transition-colors" />
      </div>

      {/* Título */}
      <h3 className="font-display text-xl font-bold text-militar-800 mb-2 group-hover:text-militar-900 transition-colors">
        {titulo}
      </h3>

      {/* Descrição */}
      <p className="text-feb-600 text-sm leading-relaxed flex-1">
        {descricao}
      </p>

      {/* Status/Link */}
      <div className="mt-4 pt-4 border-t border-feb-200">
        {disponivel ? (
          <span className="inline-flex items-center gap-1 text-sm font-medium text-militar-600
                         group-hover:text-dourado-600 transition-colors">
            Visitar sala
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </span>
        ) : (
          <span className="text-sm text-feb-400 italic">Em construção</span>
        )}
      </div>
    </div>
  )

  if (!disponivel) {
    return <Conteudo />
  }

  return (
    <Link to={to}>
      <Conteudo />
    </Link>
  )
}