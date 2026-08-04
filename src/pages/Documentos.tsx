import { useState } from 'react';
import { FileText } from 'lucide-react';
import DocumentCard from '../components/DocumentCard';
import documentsData from '../data/documents.json';

export default function Documentos() {
  const [filtro, setFiltro] = useState('');
  const docs = Array.isArray(documentsData) ? documentsData : [];

  const filtrados = docs.filter(d => {
    const title = d.title || '';
    return title.toLowerCase().includes(filtro.toLowerCase());
  });

  return (
    <div className="min-h-screen">
      <div className="bg-militar-900 text-pergaminho py-12 border-b-2 border-dourado-600">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="font-display text-3xl font-bold flex items-center gap-3">
            <FileText className="text-dourado-400" /> Documentos Históricos
          </h1>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="mb-8">
          <input
            type="text"
            placeholder="Pesquisar documentos..."
            value={filtro}
            onChange={(e) => setFiltro(e.target.value)}
            className="w-full max-w-md p-2 border rounded"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtrados.map(doc => (
            <DocumentCard
              key={doc.id}
              slug={doc.slug}
              title={doc.title}
              type={doc.type}
              date={doc.date}
            />
          ))}
        </div>
        {filtrados.length === 0 && (
          <p className="text-center text-feb-500 py-10">Nenhum documento encontrado.</p>
        )}
      </div>
    </div>
  );
}