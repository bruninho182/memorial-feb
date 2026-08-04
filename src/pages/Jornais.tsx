import { useState } from 'react';
import { Newspaper } from 'lucide-react';
import NewspaperCard from '../components/NewspaperCard';
import newspapersData from '../data/newspapers.json';

export default function Jornais() {
  const [filtro, setFiltro] = useState('');
  const jornais = Array.isArray(newspapersData) ? newspapersData : [];
  const filtrados = jornais.filter(j => (j.title || '').toLowerCase().includes(filtro.toLowerCase()));

  return (
    <div className="min-h-screen">
      <div className="bg-militar-900 text-pergaminho py-16 border-b-2 border-dourado-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Newspaper className="w-12 h-12 text-dourado-400 mx-auto mb-4" />
          <h1 className="font-display text-4xl font-bold mb-4">A FEB nos Jornais</h1>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-10">
        <input type="text" placeholder="Pesquisar..." value={filtro} onChange={e => setFiltro(e.target.value)} className="w-full max-w-md p-2 border rounded mb-8" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtrados.map(j => <NewspaperCard key={j.id} slug={j.slug} name={j.name} date={j.date} title={j.title} cover={j.cover} />)}
        </div>
      </div>
    </div>
  );
}