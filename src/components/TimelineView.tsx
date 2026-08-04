import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Calendar, MapPin, ChevronDown, ChevronUp, ExternalLink } from 'lucide-react'
import SourceBadge from './SourceBadge'

interface TimelineEvent {
  id: number
  data: string
  titulo: string
  descricao: string
  categoria: string
  local: string
  imagem: string | null
  fonte_tipo: 'livro' | 'documento' | 'site' | 'arquivo'
  fonte_descricao: string
}

interface TimelineViewProps {
  eventos: TimelineEvent[]
}

const categoriasCores: Record<string, string> = {
  mundial: 'bg-blue-100 text-blue-800 border-blue-300',
  navios: 'bg-cyan-100 text-cyan-800 border-cyan-300',
  politico: 'bg-purple-100 text-purple-800 border-purple-300',
  feb: 'bg-militar-100 text-militar-800 border-militar-300',
  batalha: 'bg-red-100 text-red-800 border-red-300',
}

function formatarData(dataISO: string): string {
  const [ano, mes, dia] = dataISO.split('-')
  const meses = [
    'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
    'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'
  ]
  return `${parseInt(dia)} de ${meses[parseInt(mes) - 1]} de ${ano}`
}

export default function TimelineView({ eventos }: TimelineViewProps) {
  const [expandedId, setExpandedId] = useState<number | null>(null)
  const [filtroCategoria, setFiltroCategoria] = useState<string>('todas')

  const categorias = ['todas', ...new Set(eventos.map(e => e.categoria))]
  const eventosFiltrados = filtroCategoria === 'todas'
    ? eventos
    : eventos.filter(e => e.categoria === filtroCategoria)

  const toggleExpand = (id: number) => {
    setExpandedId(expandedId === id ? null : id)
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Filtros */}
      <div className="flex flex-wrap gap-2 mb-10 justify-center">
        {categorias.map((cat) => (
          <button
            key={cat}
            onClick={() => setFiltroCategoria(cat)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all
              ${filtroCategoria === cat
                ? 'bg-militar-700 text-white border-militar-600 shadow-md'
                : 'bg-white text-feb-700 border-feb-300 hover:border-militar-400 hover:bg-feb-50'
              }`}
          >
            {cat === 'todas' ? 'Todos os eventos' : cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>

      {/* Linha do tempo */}
      <div className="relative">
        {/* Linha central */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-feb-300 md:-translate-x-px" />

        <div className="space-y-8">
          {eventosFiltrados.map((evento, index) => {
            const isExpanded = expandedId === evento.id
            const isLeft = index % 2 === 0

            return (
              <motion.div
                key={evento.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className={`relative flex items-start gap-6
                  ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}
                  flex-row pl-12 md:pl-0`}
              >
                {/* Ponto na linha */}
                <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-dourado-500 rounded-full border-2 border-white shadow-md
                              -translate-x-1/2 z-10 mt-5" />

                {/* Card */}
                <div className={`flex-1 md:w-1/2 ${isLeft ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                  <div
                    onClick={() => toggleExpand(evento.id)}
                    className="card-museu p-5 cursor-pointer group"
                  >
                    {/* Data */}
                    <div className={`flex items-center gap-2 text-sm font-mono text-militar-600 mb-2
                                  ${isLeft ? 'md:justify-end' : ''}`}>
                      <Calendar className="w-4 h-4 flex-shrink-0" />
                      <span>{formatarData(evento.data)}</span>
                    </div>

                    {/* Título */}
                    <h3 className="font-display text-lg font-bold text-militar-800 mb-2 group-hover:text-dourado-700 transition-colors">
                      {evento.titulo}
                    </h3>

                    {/* Categoria e Local */}
                    <div className={`flex flex-wrap gap-2 mb-3 ${isLeft ? 'md:justify-end' : ''}`}>
                      <span className={`text-xs px-2 py-0.5 rounded-full border ${categoriasCores[evento.categoria] || 'bg-gray-100 text-gray-700 border-gray-300'}`}>
                        {evento.categoria}
                      </span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-feb-100 text-feb-600 border border-feb-200 flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {evento.local}
                      </span>
                    </div>

                    {/* Botão expandir */}
                    <button
                      className={`flex items-center gap-1 text-sm text-militar-500 hover:text-dourado-600 transition-colors
                                ${isLeft ? 'md:justify-end md:ml-auto' : ''}`}
                    >
                      {isExpanded ? (
                        <>Ver menos <ChevronUp className="w-4 h-4" /></>
                      ) : (
                        <>Ver detalhes <ChevronDown className="w-4 h-4" /></>
                      )}
                    </button>

                    {/* Conteúdo expandido */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className={`mt-4 pt-4 border-t border-feb-200 ${isLeft ? 'md:text-left' : ''}`}>
                            <p className="text-feb-700 leading-relaxed text-sm">
                              {evento.descricao}
                            </p>
                            <div className="mt-3">
                              <SourceBadge
                                tipo={evento.fonte_tipo}
                                descricao={evento.fonte_descricao}
                              />
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Espaçador para o outro lado no desktop */}
                <div className="hidden md:block flex-1" />
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  )
}