import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, FileText, MapPin, Calendar, User, BookOpen, Archive } from 'lucide-react';
import documentsData from '../data/documents.json';
import PhotoGallery from '../components/PhotoGallery';
import SourceBadge from '../components/SourceBadge';
import ExploreMore from '../components/ExploreMore';

export default function DocumentoDetalhe() {
  const { slug } = useParams<{ slug: string }>();
  const docs: any[] = documentsData;
  const doc = docs.find((d: any) => d.slug === slug);

  if (!doc) return <div className="text-center py-20">Documento não encontrado.</div>;

  return (
    <div className="min-h-screen">
      {/* Cabeçalho */}
      <div className="bg-militar-900 text-pergaminho py-12 border-b-2 border-dourado-600">
        <div className="max-w-5xl mx-auto px-4">
          <Link to="/documentos" className="inline-flex items-center gap-2 text-feb-300 hover:text-dourado-300 mb-4">
            <ArrowLeft className="w-4 h-4" /> Voltar para Documentos
          </Link>
          <h1 className="font-display text-3xl md:text-4xl font-bold mb-2">{doc.title}</h1>
          <div className="flex flex-wrap gap-4 mt-4 text-sm">
            <span className="flex items-center gap-1"><FileText className="w-4 h-4 text-dourado-400" /> {doc.type}</span>
            <span className="flex items-center gap-1"><Calendar className="w-4 h-4 text-dourado-400" /> {doc.date}</span>
            {doc.location && <span className="flex items-center gap-1"><MapPin className="w-4 h-4 text-dourado-400" /> {doc.location}</span>}
            {doc.author && <span className="flex items-center gap-1"><User className="w-4 h-4 text-dourado-400" /> {doc.author}</span>}
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-10 space-y-12">
        {/* Descrição */}
        <section>
          <h2 className="font-display text-2xl font-bold text-militar-800 mb-4 flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-dourado-500" /> Descrição
          </h2>
          <p className="text-feb-700 leading-relaxed">{doc.description}</p>
        </section>

        {/* Transcrição */}
        {doc.transcription && (
          <section>
            <h2 className="font-display text-2xl font-bold text-militar-800 mb-4">Transcrição</h2>
            <div className="bg-pergaminho border border-feb-200 rounded-lg p-6">
              <p className="text-feb-700 leading-relaxed whitespace-pre-line">{doc.transcription}</p>
              {doc.demonstracao && (
                <p className="text-xs text-amber-600 mt-3 italic">Trecho demonstrativo — não corresponde ao documento original.</p>
              )}
            </div>
          </section>
        )}

        {/* Informações de arquivo e direitos */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="font-display text-xl font-bold text-militar-800 mb-3 flex items-center gap-2">
              <Archive className="w-5 h-5 text-dourado-500" /> Arquivo
            </h3>
            <p className="text-feb-700">{doc.archive}</p>
            <p className="text-sm text-feb-500 mt-1"><strong>Direitos:</strong> {doc.rights}</p>
          </div>
          {doc.sourceId && (
            <div>
              <h3 className="font-display text-xl font-bold text-militar-800 mb-3">Fonte</h3>
              <SourceBadge tipo="documento" descricao={`Fonte de referência #${doc.sourceId}`} />
            </div>
          )}
        </div>

        {/* Galeria de imagens do documento (páginas, etc.) */}
        {doc.galeria && doc.galeria.length > 0 && (
          <section>
            <h2 className="font-display text-2xl font-bold text-militar-800 mb-4">Páginas do Documento</h2>
            <PhotoGallery imagens={doc.galeria} />
          </section>
        )}

        {/* Tags */}
        {doc.tags && doc.tags.length > 0 && (
          <section>
            <h2 className="font-display text-xl font-bold text-militar-800 mb-3">Tags</h2>
            <div className="flex flex-wrap gap-2">
              {doc.tags.map((tag: string) => (
                <Link key={tag} to={`/pesquisa?q=${tag}`} className="px-3 py-1 bg-feb-100 text-feb-700 text-xs rounded-full hover:bg-dourado-100 hover:text-dourado-700 transition-colors">
                  {tag}
                </Link>
              ))}
            </div>
          </section>
        )}

        <ExploreMore
          sugestoes={[
            { texto: 'Ver todos os documentos', url: '/documentos' },
            { texto: 'Explorar batalhas relacionadas', url: '/batalhas' },
            { texto: 'Pesquisar no arquivo', url: '/pesquisa' },
          ]}
        />
      </div>
    </div>
  );
}