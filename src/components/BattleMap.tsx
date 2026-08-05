import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

interface MapPoint {
  lat: number;
  lng: number;
  title: string;
  date?: string;
  descricao?: string;
}

interface BattleMapProps {
  center: { lat: number; lng: number };
  zoom?: number;
  pontos?: MapPoint[];
}

export default function BattleMap({ center, zoom = 13, pontos = [] }: BattleMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    const map = L.map(mapRef.current).setView([center.lat, center.lng], zoom);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 18,
    }).addTo(map);

    // Adicionar marcadores
    pontos.forEach(p => {
      const marker = L.marker([p.lat, p.lng]).addTo(map);
      const popupContent = `<strong>${p.title}</strong>${p.date ? `<br>${p.date}` : ''}${p.descricao ? `<br><small>${p.descricao}</small>` : ''}`;
      marker.bindPopup(popupContent);
    });

    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, [center, zoom, pontos]);

  return <div ref={mapRef} className="w-full h-64 md:h-96 rounded-lg border-2 border-feb-300 shadow-lg" />;
}