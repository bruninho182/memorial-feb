import { Link } from 'react-router-dom';
import { Package } from 'lucide-react';

interface EquipmentCardProps {
  slug: string;
  nome: string;
  tipo: string;
  descricao: string;
}

export default function EquipmentCard({ slug, nome, tipo, descricao }: EquipmentCardProps) {
  return (
    <Link to={`/equipamentos/${slug}`} className="card-museu p-5 flex gap-4 items-start hover:bg-feb-50 transition-colors">
      <div className="w-12 h-12 bg-feb-200 rounded-lg flex items-center justify-center flex-shrink-0">
        <Package className="w-6 h-6 text-militar-600" />
      </div>
      <div>
        <h4 className="font-bold text-militar-800">{nome}</h4>
        <p className="text-xs text-dourado-600 uppercase">{tipo}</p>
        <p className="text-sm text-feb-700 mt-1">{descricao.slice(0, 80)}...</p>
      </div>
    </Link>
  );
}