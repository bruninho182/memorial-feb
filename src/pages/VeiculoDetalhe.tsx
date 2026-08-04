import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Truck } from 'lucide-react';
import vehiclesData from '../data/vehicles.json';

export default function VeiculoDetalhe() {
  const { slug } = useParams<{ slug: string }>();
  const veiculos = Array.isArray(vehiclesData) ? vehiclesData : [];
  const veiculo = veiculos.find(v => v.slug === slug);
  if (!veiculo) return <div className="text-center py-20">Veículo não encontrado.</div>;

  return (
    <div className="min-h-screen">
      <div className="bg-militar-900 text-pergaminho py-12 border-b-2 border-dourado-600">
        <div className="max-w-4xl mx-auto px-4">
          <Link to="/veiculos" className="inline-flex items-center gap-2 text-feb-300 hover:text-dourado-300 mb-4"><ArrowLeft className="w-4 h-4" /> Voltar</Link>
          <h1 className="font-display text-3xl font-bold">{veiculo.nome}</h1>
          <p className="text-dourado-400">{veiculo.tipo} — Origem: {veiculo.origem}</p>
        </div>
      </div>
      <div className="max-w-4xl mx-auto px-4 py-10">
        <p className="text-feb-700">{veiculo.descricao}</p>
        <p className="mt-2"><strong>Uso pela FEB:</strong> {veiculo.utilizacao_feb}</p>
      </div>
    </div>
  );
}