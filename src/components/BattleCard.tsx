import { Link } from 'react-router-dom';
import { Swords, MapPin, Calendar } from 'lucide-react';

interface BattleCardProps {
  slug: string;
  nome: string;
  subtitulo: string;
  data_inicio: string;
  data_fim: string;
  local: string;
  descricao: string;
}

export default function BattleCard({ slug, nome, subtitulo, data_inicio, data_fim, local, descricao }: BattleCardProps) {
  return (
    <Link to={`/batalhas/${slug}`} className="card-museu p-6 flex flex-col h-full hover:-translate-y-1 transition-transform group">
      <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-red-200 transition-colors">
        <Swords className="w-6 h-6 text-red-600" />
      </div>
      <h3 className="font-display text-xl font-bold text-militar-800 mb-1">{nome}</h3>
      <p className="text-sm text-dourado-600 italic mb-3">{subtitulo}</p>
      <div className="flex flex-wrap gap-3 text-xs text-feb-600 mb-4">
        <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {data_inicio} — {data_fim}</span>
        <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {local}</span>
      </div>
      <p className="text-feb-700 text-sm leading-relaxed flex-1">{descricao.slice(0, 120)}...</p>
    </Link>
  );
}