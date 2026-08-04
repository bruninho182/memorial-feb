import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Edit } from 'lucide-react';
import { api } from '../../lib/api';

export default function BattleList() {
  const [battles, setBattles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getAll('battles').then(data => {
      setBattles(data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="p-8">Carregando...</div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-militar-800">Batalhas</h1>
        <Link to="/admin/battles/new" className="botao-dourado flex items-center gap-2">
          <Plus className="w-4 h-4" /> Nova
        </Link>
      </div>
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-militar-100 text-militar-800">
            <tr>
              <th className="text-left p-3">Nome</th>
              <th className="text-left p-3">Data</th>
              <th className="text-left p-3">Local</th>
              <th className="text-left p-3">Status</th>
              <th className="p-3">Ações</th>
            </tr>
          </thead>
          <tbody>
            {battles.map(b => (
              <tr key={b.id} className="border-t hover:bg-feb-50">
                <td className="p-3 font-medium">{b.name}</td>
                <td className="p-3">{b.start_date} — {b.end_date}</td>
                <td className="p-3">{b.location_id || '—'}</td>
                <td className="p-3">
                  <span className={`px-2 py-0.5 rounded-full text-xs ${
                    b.is_published ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {b.is_published ? 'Publicado' : 'Rascunho'}
                  </span>
                </td>
                <td className="p-3 text-center">
                  <Link to={`/admin/battles/${b.id}/edit`} className="text-militar-600 hover:text-dourado-600">
                    <Edit className="w-4 h-4 inline" />
                  </Link>
                </td>
              </tr>
            ))}
            {battles.length === 0 && (
              <tr><td colSpan={5} className="text-center p-4 text-feb-500">Nenhuma batalha cadastrada.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}