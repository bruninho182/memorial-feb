import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, FileText } from 'lucide-react';
import documentsData from '../data/documents.json';
import DocumentViewer from '../components/DocumentViewer';
import SourceBadge from '../components/SourceBadge';

export default function DocumentoDetalhe() {
  const { slug } = useParams<{ slug: string }>();
  const doc = documentsData.find(d => d.slug === slug);

  if (!doc) return <div className="text-center py-20">Documento não encontrado.</div>;

  return (
    <div className="min-h-screen">
      <div className="bg-militar-900 text-pergaminho py-12 border-b-2 border-dourado-600">
        <div className="max-w-4xl mx-auto px-4">
          <Link to="/documentos" className="inline-flex items-center gap-2 text-feb-300 hover:text-dourado-300 mb-4">
            <ArrowLeft className="w-4 h-4" /> Voltar
          </Link>
          <h1 className="font-display text-3xl font-bold">{doc.title}</h1>
          <p className="text-feb-300 mt-2">{doc.document_type} — {doc.date}</p>
        </div>
      </div>
      <div className="max-w-5xl mx-auto px-4 py-10">
        {doc.file_url ? (
          <DocumentViewer imageUrl={doc.file_url} title={doc.title} />
        ) : (
          <p className="text-feb-500">Imagem do documento não disponível.</p>
        )}
        {doc.transcription && (
          <div className="mt-8">
            <h2 className="font-display text-xl font-bold text-militar-800 mb-3">Transcrição</h2>
            <p className="text-feb-700 whitespace-pre-line">{doc.transcription}</p>
          </div>
        )}
        {doc.source && <div className="mt-4"><SourceBadge tipo="documento" descricao={doc.source} /></div>}
      </div>
    </div>
  );
}