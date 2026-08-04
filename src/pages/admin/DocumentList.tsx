import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Edit } from 'lucide-react';
import { api } from '../../lib/api';

export default function DocumentList() {
  const [documents, setDocuments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getAll('documents').then(data => {
      setDocuments(data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="p-8">Carregando...</div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-militar-800">Documentos</h1>
        <Link to="/admin/documents/new" className="botao-dourado flex items-center gap-2">
          <Plus className="w-4 h-4" /> Novo
        </Link>
      </div>
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-militar-100 text-militar-800">
            <tr>
              <th className="text-left p-3">Título</th>
              <th className="text-left p-3">Tipo</th>
              <th className="text-left p-3">Data</th>
              <th className="text-left p-3">Status</th>
              <th className="p-3">Ações</th>
            </tr>
          </thead>
          <tbody>
            {documents.map(d => (
              <tr key={d.id} className="border-t hover:bg-feb-50">
                <td className="p-3 font-medium">{d.title}</td>
                <td className="p-3">{d.document_type}</td>
                <td className="p-3">{d.date}</td>
                <td className="p-3">
                  <span className={`px-2 py-0.5 rounded-full text-xs ${
                    d.is_published ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {d.is_published ? 'Publicado' : 'Rascunho'}
                  </span>
                </td>
                <td className="p-3 text-center">
                  <Link to={`/admin/documents/${d.id}/edit`} className="text-militar-600 hover:text-dourado-600">
                    <Edit className="w-4 h-4 inline" />
                  </Link>
                </td>
              </tr>
            ))}
            {documents.length === 0 && (
              <tr><td colSpan={5} className="text-center p-4 text-feb-500">Nenhum documento cadastrado.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}