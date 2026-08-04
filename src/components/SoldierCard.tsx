import { Link } from 'react-router-dom';
import { User, MapPin, ShieldCheck } from 'lucide-react';

interface SoldierCardProps {
  slug: string;
  nome: string;
  patente: string;
  cidade: string;
  estado: string;
  photo_url?: string;
}

export default function SoldierCard({ slug, nome, patente, cidade, estado, photo_url }: SoldierCardProps) {
  return (
    <Link to={`/pracinhas/${slug}`} className="card-museu p-4 flex items-center gap-4 hover:bg-feb-50 transition-colors">
      {photo_url ? (
        <img
          src={photo_url}
          alt={nome}
          className="w-12 h-12 rounded-full object-cover border-2 border-dourado-400 flex-shrink-0"
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = 'none';
            (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden');
          }}
        />
      ) : null}
      <div className={`w-12 h-12 bg-militar-100 rounded-full flex items-center justify-center flex-shrink-0 ${photo_url ? 'hidden' : ''}`}>
        <User className="w-6 h-6 text-militar-600" />
      </div>
      <div className="min-w-0">
        <h4 className="font-bold text-militar-800 truncate">{nome}</h4>
        <p className="text-sm text-feb-600 flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5" /> {patente}</p>
        <p className="text-xs text-feb-500 flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {cidade}, {estado}</p>
      </div>
    </Link>
  );
}