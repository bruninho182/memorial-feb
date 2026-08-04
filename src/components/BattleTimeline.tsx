import { useState } from 'react';
import { Calendar, MapPin, ChevronDown, ChevronUp } from 'lucide-react';

interface TimelineEvento {
  data: string;
  descricao: string;
  unidades?: string[];
  coordenadas?: { lat: number; lng: number };
}

interface BattleTimelineProps {
  eventos: TimelineEvento[];
}

export default function BattleTimeline({ eventos }: BattleTimelineProps) {
  const [expandido, setExpandido] = useState<number | null>(null);

  return (
    <div className="space-y-4">
      {eventos.map((evento, idx) => (
        <div key={idx} className="border-l-2 border-dourado-400 pl-4 relative">
          <div className="absolute w-3 h-3 bg-dourado-500 rounded-full -left-[7px] top-1.5" />
          <div className="flex items-center gap-2 text-sm font-mono text-militar-600 mb-1">
            <Calendar className="w-4 h-4" />
            <span>{evento.data}</span>
          </div>
          <p className="text-feb-800">{evento.descricao}</p>
          {evento.unidades && (
            <p className="text-xs text-feb-500 mt-1">Unidades: {evento.unidades.join(', ')}</p>
          )}
        </div>
      ))}
    </div>
  );
}