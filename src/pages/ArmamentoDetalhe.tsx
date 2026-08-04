import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Crosshair } from 'lucide-react';
import weaponsData from '../data/weapons.json';

export default function ArmamentoDetalhe() {
  const { slug } = useParams<{ slug: string }>();
  const armas = Array.isArray(weaponsData) ? weaponsData : [];
  const arma = armas.find(w => w.slug === slug);
  if (!arma) return <div className="text-center py-20">Armamento não encontrado.</div>;

  return (
    <div className="min-h-screen">
      <div className="bg-militar-900 text-pergaminho py-12 border-b-2 border-dourado-600">
        <div className="max-w-4xl mx-auto px-4">
          <Link to="/armamentos" className="inline-flex items-center gap-2 text-feb-300 hover:text-dourado-300 mb-4"><ArrowLeft className="w-4 h-4" /> Voltar</Link>
          <h1 className="font-display text-3xl font-bold">{arma.nome}</h1>
          <p className="text-dourado-400">{arma.tipo} — Origem: {arma.origem}</p>
        </div>
      </div>
      <div className="max-w-4xl mx-auto px-4 py-10">
        <p className="text-feb-700">{arma.descricao}</p>
        <p className="mt-2"><strong>Uso pela FEB:</strong> {arma.utilizacao_feb}</p>
      </div>
    </div>
  );
}