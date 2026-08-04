import { Link } from 'react-router-dom';
import { Truck } from 'lucide-react';

interface VehicleCardProps {
  slug: string;
  nome: string;
  tipo: string;
  origem: string;
}

export default function VehicleCard({ slug, nome, tipo, origem }: VehicleCardProps) {
  return (
    <Link to={`/veiculos/${slug}`} className="card-museu p-5 flex gap-4 items-start hover:bg-feb-50 transition-colors">
      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
        <Truck className="w-6 h-6 text-blue-600" />
      </div>
      <div>
        <h4 className="font-bold text-militar-800">{nome}</h4>
        <p className="text-xs text-dourado-600 uppercase">{tipo}</p>
        <p className="text-xs text-feb-500">Origem: {origem}</p>
      </div>
    </Link>
  );
}