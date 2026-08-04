import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import soldiersData from '../data/soldiers.json';

export default function SoldierJourney() {
  const { slug } = useParams<{ slug: string }>();
  const soldier = soldiersData.find(s => s.slug === slug);

  if (!soldier) return <div className="min-h-screen bg-militar-950 flex items-center justify-center"><span className="text-pergaminho">Pracinha não encontrado.</span></div>;

  return (
    <div className="min-h-screen bg-militar-950 text-pergaminho">
      <div className="max-w-4xl mx-auto px-4 py-16">
        <Link to="/pracinhas" className="text-feb-300 hover:text-dourado-300 inline-flex items-center gap-2 mb-8">
          <ArrowLeft className="w-4 h-4" /> Voltar
        </Link>
        <div className="text-center mb-12">
          <div className="w-24 h-24 mx-auto bg-militar-700 rounded-full flex items-center justify-center text-3xl font-bold mb-4">
            {soldier.full_name.charAt(0)}
          </div>
          <h1 className="font-display text-4xl font-bold mb-2">{soldier.full_name}</h1>
          <p className="text-dourado-400">{soldier.rank} — {soldier.unit_id || 'Unidade não informada'}</p>
        </div>
        <div className="relative pl-8 border-l-2 border-dourado-700 space-y-8">
          {soldier.birth_date && (
            <div className="relative">
              <div className="absolute w-4 h-4 bg-dourado-500 rounded-full -left-[9px] top-1" />
              <h3 className="font-bold text-dourado-400">Nascimento</h3>
              <p>{soldier.birth_date} — {soldier.birth_city}, {soldier.birth_state}</p>
            </div>
          )}
          <div className="relative">
            <div className="absolute w-4 h-4 bg-dourado-500 rounded-full -left-[9px] top-1" />
            <h3 className="font-bold text-dourado-400">Serviço na FEB</h3>
            <p>{soldier.rank} — {soldier.unit_id || 'Unidade não informada'}</p>
          </div>
          {soldier.battles && soldier.battles.map((battleId: number) => (
            <div key={battleId} className="relative">
              <div className="absolute w-4 h-4 bg-red-500 rounded-full -left-[9px] top-1" />
              <h3 className="font-bold text-red-400">Batalha</h3>
              <p>ID: {battleId}</p>
            </div>
          ))}
          <div className="relative">
            <div className="absolute w-4 h-4 bg-green-500 rounded-full -left-[9px] top-1" />
            <h3 className="font-bold text-green-400">Status</h3>
            <p>{soldier.status || 'Não informado'}</p>
          </div>
        </div>
        {soldier.biography && (
          <div className="mt-12 p-6 bg-militar-900 rounded-lg border border-militar-700">
            <h2 className="font-display text-2xl font-bold mb-4">Biografia</h2>
            <p className="leading-relaxed text-feb-300">{soldier.biography}</p>
          </div>
        )}
      </div>
    </div>
  );
}