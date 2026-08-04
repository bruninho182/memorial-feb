import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Edit } from 'lucide-react';
import { api } from '../../lib/api';

export default function SoldierList() {
  const [soldiers, setSoldiers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getAll('soldiers').then(data => {
      setSoldiers(data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="p-8">Carregando...</div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-militar-800">Pracinhas</h1>
        <Link to="/admin/soldiers/new" className="botao-dourado flex items-center gap-2">
          <Plus className="w-4 h-4" /> Novo
        </Link>
      </div>
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-militar-100 text-militar-800">
            <tr>
              <th className="text-left p-3">Nome</th>
              <th className="text-left p-3">Patente</th>
              <th className="text-left p-3">Cidade/Estado</th>
              <th className="text-left p-3">Status</th>
              <th className="p-3">Ações</th>
            </tr>
          </thead>
          <tbody>
            {soldiers.map(s => (
              <tr key={s.id} className="border-t hover:bg-feb-50">
                <td className="p-3 font-medium">{s.full_name}</td>
                <td className="p-3">{s.rank}</td>
                <td className="p-3">{s.birth_city}, {s.birth_state}</td>
                <td className="p-3">
                  <span className={`px-2 py-0.5 rounded-full text-xs ${
                    s.is_published ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {s.is_published ? 'Publicado' : 'Rascunho'}
                  </span>
                </td>
                <td className="p-3 text-center">
                  <Link to={`/admin/soldiers/${s.id}/edit`} className="text-militar-600 hover:text-dourado-600">
                    <Edit className="w-4 h-4 inline" />
                  </Link>
                </td>
              </tr>
            ))}
            {soldiers.length === 0 && (
              <tr><td colSpan={5} className="text-center p-4 text-feb-500">Nenhum pracinha cadastrado.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}