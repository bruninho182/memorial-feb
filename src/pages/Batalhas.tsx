import { useState } from 'react';
import { Shield } from 'lucide-react';
import BattleCard from '../components/BattleCard';
import battlesData from '../data/battles.json';

export default function Batalhas() {
  const [filtro, setFiltro] = useState('');
  const battles = Array.isArray(battlesData) ? battlesData : [];

  const batalhasFiltradas = battles.filter(b => {
    const nome = b.nome || '';
    return nome.toLowerCase().includes(filtro.toLowerCase());
  });

  return (
    <div className="min-h-screen">
      <div className="bg-militar-900 text-pergaminho py-16 border-b-2 border-dourado-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Shield className="w-12 h-12 text-dourado-400 mx-auto mb-4" />
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">Batalhas da FEB</h1>
          <p className="text-feb-300 text-lg max-w-2xl mx-auto">
            Conheça as principais operações e combates travados pela Força Expedicionária Brasileira na Campanha da Itália.
          </p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="mb-8">
          <input
            type="text"
            placeholder="Pesquisar batalha..."
            value={filtro}
            onChange={(e) => setFiltro(e.target.value)}
            className="w-full max-w-md p-2 border rounded"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {batalhasFiltradas.map((batalha) => (
            <BattleCard
              key={batalha.id}
              slug={batalha.slug}
              nome={batalha.nome}
              subtitulo={batalha.subtitulo}
              data_inicio={batalha.data_inicio}
              data_fim={batalha.data_fim}
              local={batalha.local}
              descricao={batalha.descricao}
            />
          ))}
        </div>
        {batalhasFiltradas.length === 0 && (
          <p className="text-center text-feb-500 py-10">Nenhuma batalha encontrada.</p>
        )}
      </div>
    </div>
  );
}