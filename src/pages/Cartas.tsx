import { useState } from 'react';
import { Mail } from 'lucide-react';
import LetterCard from '../components/LetterCard';
import lettersData from '../data/letters.json';

export default function Cartas() {
  const [filtro, setFiltro] = useState('');
  const cartas = Array.isArray(lettersData) ? lettersData : [];

  const filtradas = cartas.filter(c => {
    const title = c.title || '';
    return title.toLowerCase().includes(filtro.toLowerCase());
  });

  return (
    <div className="min-h-screen">
      <div className="bg-militar-900 text-pergaminho py-12 border-b-2 border-dourado-600">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="font-display text-3xl font-bold flex items-center gap-3"><Mail className="text-dourado-400" /> Cartas da FEB</h1>
          <p className="text-feb-300 mt-2">Correspondências entre os pracinhas e suas famílias.</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="mb-8">
          <input
            type="text"
            placeholder="Pesquisar cartas..."
            value={filtro}
            onChange={(e) => setFiltro(e.target.value)}
            className="w-full max-w-md p-2 border rounded"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtradas.map(carta => (
            <LetterCard
              key={carta.id}
              slug={carta.slug}
              title={carta.title}
              sender={carta.sender}
              date={carta.date}
            />
          ))}
        </div>
        {filtradas.length === 0 && (
          <p className="text-center text-feb-500 py-10">Nenhuma carta encontrada.</p>
        )}
      </div>
    </div>
  );
}