import { useEffect, useState } from 'react';
import { Users, Swords, FileText, Camera } from 'lucide-react';
import { api } from '../../lib/api';

export default function Dashboard() {
  const [stats, setStats] = useState({ soldiers: 0, battles: 0, documents: 0, photographs: 0 });

  useEffect(() => {
    async function fetchStats() {
      try {
        const [soldiers, battles, docs, photos] = await Promise.all([
          api.getAll('soldiers'),
          api.getAll('battles'),
          api.getAll('documents'),
          api.getAll('photographs'),
        ]);
        setStats({
          soldiers: soldiers.length,
          battles: battles.length,
          documents: docs.length,
          photographs: photos.length,
        });
      } catch (error) {
        console.error('Erro ao carregar estatísticas:', error);
      }
    }
    fetchStats();
  }, []);

  const cards = [
    { label: 'Pracinhas', value: stats.soldiers, icon: Users, color: 'bg-blue-100 text-blue-700' },
    { label: 'Batalhas', value: stats.battles, icon: Swords, color: 'bg-red-100 text-red-700' },
    { label: 'Documentos', value: stats.documents, icon: FileText, color: 'bg-amber-100 text-amber-700' },
    { label: 'Fotografias', value: stats.photographs, icon: Camera, color: 'bg-green-100 text-green-700' },
  ];

  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-militar-800 mb-8">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map(card => (
          <div key={card.label} className="bg-white rounded-lg shadow p-6">
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${card.color} mb-4`}>
              <card.icon className="w-6 h-6" />
            </div>
            <p className="text-3xl font-bold text-militar-800">{card.value}</p>
            <p className="text-feb-600 text-sm">{card.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}