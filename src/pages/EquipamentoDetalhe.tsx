import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Package } from 'lucide-react';
import equipmentData from '../data/equipment.json';

export default function EquipamentoDetalhe() {
  const { slug } = useParams<{ slug: string }>();
  const items = Array.isArray(equipmentData) ? equipmentData : [];
  const equip = items.find(e => e.slug === slug);
  if (!equip) return <div className="text-center py-20">Equipamento não encontrado.</div>;

  return (
    <div className="min-h-screen">
      <div className="bg-militar-900 text-pergaminho py-12 border-b-2 border-dourado-600">
        <div className="max-w-4xl mx-auto px-4">
          <Link to="/equipamentos" className="inline-flex items-center gap-2 text-feb-300 hover:text-dourado-300 mb-4"><ArrowLeft className="w-4 h-4" /> Voltar</Link>
          <h1 className="font-display text-3xl font-bold">{equip.nome}</h1>
          <p className="text-dourado-400">{equip.tipo} — Origem: {equip.origem}</p>
        </div>
      </div>
      <div className="max-w-4xl mx-auto px-4 py-10">
        <p className="text-feb-700">{equip.descricao}</p>
        <p className="mt-2"><strong>Utilização:</strong> {equip.utilizacao}</p>
        {equip.curiosidades && <p className="mt-2 italic">{equip.curiosidades}</p>}
      </div>
    </div>
  );
}