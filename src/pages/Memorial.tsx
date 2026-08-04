import { useState } from 'react';
import { Shield, X } from 'lucide-react';
import soldiersData from '../data/soldiers.json';

export default function Memorial() {
  const [selected, setSelected] = useState<any>(null);

  return (
    <div className="min-h-screen bg-militar-950 text-pergaminho">
      <div className="max-w-5xl mx-auto px-4 py-16 text-center">
        <Shield className="w-12 h-12 text-dourado-400 mx-auto mb-4" />
        <h1 className="font-display text-4xl font-bold mb-4">Memorial</h1>
        <p className="text-feb-300 mb-8">Aqueles que serviram na Força Expedicionária Brasileira</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mt-8">
          {soldiersData.map(s => (
            <button
              key={s.id}
              onClick={() => setSelected(s)}
              className="p-4 bg-militar-900 rounded-lg hover:bg-militar-800 transition-colors text-left border border-militar-700"
            >
              <div className="w-16 h-16 bg-militar-700 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-2">
                {s.full_name.charAt(0)}
              </div>
              <p className="text-sm font-medium truncate">{s.full_name}</p>
              <p className="text-xs text-feb-400">{s.rank}</p>
            </button>
          ))}
        </div>
      </div>

      {selected && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4" onClick={() => setSelected(null)}>
          <div className="bg-militar-900 border border-dourado-700 rounded-lg p-8 max-w-md w-full" onClick={e => e.stopPropagation()}>
            <button onClick={() => setSelected(null)} className="absolute top-4 right-4 text-feb-400 hover:text-pergaminho"><X className="w-5 h-5" /></button>
            <h2 className="font-display text-2xl font-bold text-center mb-4">{selected.full_name}</h2>
            <p className="text-dourado-400 text-center mb-4">{selected.rank} — {selected.birth_city}, {selected.birth_state}</p>
            {selected.biography && <p className="text-feb-300 text-sm">{selected.biography}</p>}
            <button onClick={() => setSelected(null)} className="block mx-auto mt-6 text-feb-400 hover:text-pergaminho">Fechar</button>
          </div>
        </div>
      )}
    </div>
  );
}