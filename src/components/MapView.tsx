import { useEffect, useRef, useState } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { X, MapPin, Calendar } from 'lucide-react'

interface Location {
  id: number
  nome: string
  lat: number
  lng: number
  data: string
  tipo: string
  descricao: string
  importancia: string
}

interface MapViewProps {
  locations: Location[]
}

const iconesPorTipo: Record<string, string> = {
  chegada: '🟢',
  batalha: '🔴',
  base: '🟡',
}

function formatarData(dataISO: string): string {
  const [ano, mes, dia] = dataISO.split('-')
  const meses = [
    'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
    'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'
  ]
  return `${parseInt(dia)} de ${meses[parseInt(mes) - 1]} de ${ano}`
}

export default function MapView({ locations }: MapViewProps) {
  const mapRef = useRef<L.Map | null>(null)
  const mapContainerRef = useRef<HTMLDivElement>(null)
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null)
  const [mapReady, setMapReady] = useState(false)

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return

    // Criar o mapa centrado na Itália
    const map = L.map(mapContainerRef.current, {
      center: [44.0, 11.0],
      zoom: 7,
      zoomControl: true,
      scrollWheelZoom: true,
    })

    // Camada do OpenStreetMap
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 18,
    }).addTo(map)

    // Criar ícone personalizado
    const createIcon = (tipo: string) => {
      const color = tipo === 'batalha' ? '#dc2626' : tipo === 'chegada' ? '#16a34a' : '#ca8a04'
      return L.divIcon({
        html: `<div style="
          width: 24px; height: 24px;
          background: ${color};
          border: 3px solid white;
          border-radius: 50%;
          box-shadow: 0 2px 8px rgba(0,0,0,0.4);
          cursor: pointer;
        "></div>`,
        className: '',
        iconSize: [24, 24],
        iconAnchor: [12, 12],
      })
    }

    // Adicionar marcadores
    locations.forEach((loc) => {
      const marker = L.marker([loc.lat, loc.lng], {
        icon: createIcon(loc.tipo),
      }).addTo(map)

      // Tooltip ao passar o mouse
      marker.bindTooltip(loc.nome, {
        direction: 'top',
        offset: [0, -14],
        className: 'font-bold text-sm',
      })

      // Click
      marker.on('click', () => {
        setSelectedLocation(loc)
      })
    })

    mapRef.current = map
    setMapReady(true)

    // Cleanup
    return () => {
      map.remove()
      mapRef.current = null
    }
  }, [locations])

  return (
    <div className="relative">
      {/* Mapa */}
      <div
        ref={mapContainerRef}
        className="w-full h-[500px] md:h-[600px] rounded-lg border-2 border-feb-300 shadow-lg z-10"
        style={{ background: '#e8e4d9' }}
      />

      {/* Estado de carregamento */}
      {!mapReady && (
        <div className="absolute inset-0 flex items-center justify-center bg-feb-100/80 rounded-lg z-20">
          <div className="text-center">
            <div className="w-10 h-10 border-4 border-militar-500 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
            <p className="text-militar-700 font-medium">Carregando mapa...</p>
          </div>
        </div>
      )}

      {/* Painel de detalhes */}
      {selectedLocation && (
        <div className="absolute top-4 right-4 z-30 w-80 max-w-[calc(100%-2rem)] bg-white rounded-lg shadow-2xl border border-feb-300 animate-fade-in">
          <div className="p-4">
            <div className="flex items-start justify-between mb-3">
              <h3 className="font-display text-lg font-bold text-militar-800 pr-2">
                {iconesPorTipo[selectedLocation.tipo] || '📍'} {selectedLocation.nome}
              </h3>
              <button
                onClick={() => setSelectedLocation(null)}
                className="p-1 hover:bg-feb-100 rounded-full transition-colors flex-shrink-0"
                aria-label="Fechar"
              >
                <X className="w-5 h-5 text-feb-500" />
              </button>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-militar-600">
                <Calendar className="w-4 h-4" />
                <span className="font-medium">{formatarData(selectedLocation.data)}</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                <span>
                  Lat: {selectedLocation.lat.toFixed(4)} | Lng: {selectedLocation.lng.toFixed(4)}
                </span>
              </div>
              <span className={`inline-block text-xs px-2 py-0.5 rounded-full font-medium
                ${selectedLocation.tipo === 'batalha' ? 'bg-red-100 text-red-700' :
                  selectedLocation.tipo === 'chegada' ? 'bg-green-100 text-green-700' :
                  'bg-yellow-100 text-yellow-700'}`}>
                {selectedLocation.tipo.charAt(0).toUpperCase() + selectedLocation.tipo.slice(1)}
              </span>
            </div>

            <p className="mt-3 text-feb-700 leading-relaxed text-sm">
              {selectedLocation.descricao}
            </p>
            <div className="mt-3 pt-3 border-t border-feb-200">
              <p className="text-xs text-feb-500 italic">
                <strong>Importância:</strong> {selectedLocation.importancia}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Legenda */}
      <div className="absolute bottom-4 left-4 z-30 bg-white/90 backdrop-blur-sm rounded-lg shadow-md border border-feb-200 p-3">
        <h4 className="text-xs font-semibold text-feb-700 mb-2 uppercase tracking-wider">Legenda</h4>
        <div className="space-y-1.5 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-600 rounded-full border border-white shadow-sm" />
            <span className="text-feb-600">Chegada / Desembarque</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-red-600 rounded-full border border-white shadow-sm" />
            <span className="text-feb-600">Batalha / Combate</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-yellow-600 rounded-full border border-white shadow-sm" />
            <span className="text-feb-600">Base / Quartel</span>
          </div>
        </div>
      </div>
    </div>
  )
}