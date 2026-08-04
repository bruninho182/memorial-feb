import { Shield, Info } from 'lucide-react'
import MapView from '../components/MapView'
import locationsData from '../data/locations.json'

export default function MapPage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-militar-900 text-pergaminho py-16 border-b-2 border-dourado-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Shield className="w-12 h-12 text-dourado-400 mx-auto mb-4" />
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Mapa da Campanha
          </h1>
          <p className="text-feb-300 text-lg max-w-2xl mx-auto">
            Explore o mapa interativo da Itália e descubra os locais por onde a FEB passou.
            Clique nos marcadores para ver detalhes sobre cada ponto histórico.
          </p>
        </div>
      </div>

      {/* Mapa */}
      <div className="max-w-7xl mx-auto px-4 py-10">
        <MapView locations={locationsData} />
      </div>

      {/* Instruções */}
      <div className="max-w-4xl mx-auto px-4 pb-16">
        <div className="bg-feb-50 border border-feb-200 rounded-lg p-6">
          <div className="flex items-start gap-3">
            <Info className="w-6 h-6 text-militar-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-display text-lg font-bold text-militar-800 mb-2">
                Como usar o mapa
              </h3>
              <ul className="text-feb-700 text-sm space-y-1.5">
                <li>• <strong>Arraste</strong> para navegar pelo mapa da Itália</li>
                <li>• <strong>Role o scroll</strong> para ampliar ou reduzir o zoom</li>
                <li>• <strong>Clique</strong> nos marcadores coloridos para ver informações detalhadas</li>
                <li>• Marcadores <span className="text-red-600 font-medium">vermelhos</span> indicam batalhas</li>
                <li>• Marcadores <span className="text-green-600 font-medium">verdes</span> indicam pontos de chegada</li>
                <li>• Marcadores <span className="text-yellow-600 font-medium">amarelos</span> indicam bases e quartéis</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}