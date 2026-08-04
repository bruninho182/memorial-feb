import { Link } from 'react-router-dom';
import { Crosshair } from 'lucide-react';

interface WeaponCardProps {
  slug: string;
  nome: string;
  tipo: string;
  origem: string;
}

export default function WeaponCard({ slug, nome, tipo, origem }: WeaponCardProps) {
  return (
    <Link to={`/armamentos/${slug}`} className="card-museu p-5 flex gap-4 items-start hover:bg-feb-50 transition-colors">
      <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
        <Crosshair className="w-6 h-6 text-red-600" />
      </div>
      <div>
        <h4 className="font-bold text-militar-800">{nome}</h4>
        <p className="text-xs text-dourado-600 uppercase">{tipo}</p>
        <p className="text-xs text-feb-500">Origem: {origem}</p>
      </div>
    </Link>
  );
}