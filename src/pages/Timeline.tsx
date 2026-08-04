import { Shield } from 'lucide-react'
import TimelineView from '../components/TimelineView'
import timelineData from '../data/timeline.json'

export default function Timeline() {
  return (
    <div className="min-h-screen">
      {/* Header da página */}
      <div className="bg-militar-900 text-pergaminho py-16 border-b-2 border-dourado-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Shield className="w-12 h-12 text-dourado-400 mx-auto mb-4" />
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Linha do Tempo
          </h1>
          <p className="text-feb-300 text-lg max-w-2xl mx-auto">
            Acompanhe os principais acontecimentos da participação brasileira na Segunda Guerra Mundial,
            desde os primeiros torpedeamentos até o retorno dos pracinhas ao Brasil.
          </p>
        </div>
      </div>

      {/* Timeline */}
      <div className="py-16 px-4">
        <TimelineView eventos={timelineData as any} />
      </div>

      {/* Nota sobre fontes */}
      <div className="max-w-4xl mx-auto px-4 pb-16">
        <div className="bg-feb-100 border border-feb-300 rounded-lg p-6 text-center">
          <p className="text-feb-700 text-sm">
            <strong>Nota sobre precisão histórica:</strong> Todas as informações apresentadas nesta linha do tempo
            são baseadas em fontes documentadas. Consulte a seção de fontes para verificar cada referência.
            Este projeto é educativo e não possui fins lucrativos.
          </p>
        </div>
      </div>
    </div>
  )
}