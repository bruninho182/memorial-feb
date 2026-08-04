import { useParams, Link } from 'react-router-dom';
import { Newspaper, Calendar, MapPin, Tag } from 'lucide-react';
import { data } from '../data';
import ArchiveBreadcrumbs from '../components/ArchiveBreadcrumbs';
import HistoricalNote from '../components/HistoricalNote';
import SourceCitation from '../components/SourceCitation';
import DocumentViewer from '../components/DocumentViewer';
import ExploreMore from '../components/ExploreMore';

export default function JornalDetalhe() {
  const { slug } = useParams<{ slug: string }>();
  const jornal = data.newspapers.find(j => j.slug === slug);

  if (!jornal) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Newspaper className="w-16 h-16 text-feb-300 mx-auto mb-4" />
          <h2 className="font-display text-2xl font-bold text-militar-800">Jornal não encontrado</h2>
          <p className="text-feb-600 mt-2">O jornal solicitado não está no nosso arquivo.</p>
          <Link to="/jornais" className="inline-block mt-4 botao-museu">Ver todos os jornais</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Cabeçalho */}
      <div className="bg-militar-900 text-pergaminho py-12 border-b-2 border-dourado-600">
        <div className="max-w-4xl mx-auto px-4">
          <ArchiveBreadcrumbs items={[
            { label: 'Arquivo', to: '/arquivo' },
            { label: 'Jornais', to: '/jornais' },
            { label: jornal.name }
          ]} />
          <h1 className="font-display text-3xl font-bold mt-2">{jornal.title}</h1>
          <div className="flex flex-wrap gap-4 mt-3 text-sm">
            <span className="flex items-center gap-1">
              <Newspaper className="w-4 h-4 text-dourado-400" />
              {jornal.name}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="w-4 h-4 text-dourado-400" />
              {jornal.date}
            </span>
            {jornal.edition && (
              <span className="bg-feb-800 px-2 py-0.5 rounded-full text-xs">
                {jornal.edition}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Conteúdo */}
      <div className="max-w-5xl mx-auto px-4 py-10">
        {/* Aviso de demonstração */}
        {jornal.demonstracao && (
          <HistoricalNote>
            Esta é uma <strong>página demonstrativa</strong>. A imagem do jornal é um placeholder e o texto foi gerado apenas para testar a interface. 
            Estamos trabalhando para obter imagens reais de jornais da época com as devidas autorizações.
          </HistoricalNote>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Visualização do jornal */}
          <div className="lg:col-span-2">
            <div className="card-museu overflow-hidden">
              <DocumentViewer 
                imageUrl={jornal.cover} 
                title={jornal.title} 
              />
            </div>
          </div>

          {/* Metadados e transcrição */}
          <div className="space-y-6">
            {/* Detalhes */}
            <div className="card-museu p-6">
              <h2 className="font-display text-xl font-bold text-militar-800 mb-4">Detalhes da Edição</h2>
              <dl className="space-y-3 text-sm">
                <div>
                  <dt className="font-medium text-feb-600">Jornal</dt>
                  <dd className="text-feb-800">{jornal.name}</dd>
                </div>
                <div>
                  <dt className="font-medium text-feb-600">Data</dt>
                  <dd className="text-feb-800">{jornal.date}</dd>
                </div>
                <div>
                  <dt className="font-medium text-feb-600">Edição</dt>
                  <dd className="text-feb-800">{jornal.edition || 'Não informada'}</dd>
                </div>
                {jornal.description && (
                  <div>
                    <dt className="font-medium text-feb-600">Contexto</dt>
                    <dd className="text-feb-800 mt-1">{jornal.description}</dd>
                  </div>
                )}
              </dl>
            </div>

            {/* Tags */}
            {jornal.tags && jornal.tags.length > 0 && (
              <div className="card-museu p-6">
                <h3 className="font-display text-lg font-bold text-militar-800 mb-3 flex items-center gap-2">
                  <Tag className="w-4 h-4" /> Tags
                </h3>
                <div className="flex flex-wrap gap-2">
                  {jornal.tags.map(tag => (
                    <Link
                      key={tag}
                      to={`/pesquisa?q=${tag}`}
                      className="px-2 py-1 bg-feb-100 text-feb-700 text-xs rounded-full hover:bg-dourado-100 hover:text-dourado-700 transition-colors"
                    >
                      {tag}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Fonte */}
            {jornal.sourceId && (
              <div className="card-museu p-6">
                <h3 className="font-display text-lg font-bold text-militar-800 mb-3">Fonte</h3>
                <SourceCitation 
                  type="arquivo" 
                  title="Acervo do jornal" 
                  description={jornal.sourceId.toString()} 
                />
              </div>
            )}
          </div>
        </div>

        {/* Transcrição */}
        {jornal.transcription && (
          <div className="mt-8 card-museu p-6">
            <h2 className="font-display text-xl font-bold text-militar-800 mb-4">Transcrição</h2>
            <div className="prose max-w-none text-feb-700 leading-relaxed">
              <p className="whitespace-pre-line">{jornal.transcription}</p>
            </div>
            {jornal.demonstracao && (
              <p className="text-xs text-amber-600 mt-3 italic">
                Texto demonstrativo — não corresponde a um jornal real.
              </p>
            )}
          </div>
        )}

        {/* Explore mais */}
        <ExploreMore 
          sugestoes={[
            { texto: 'Ver todos os jornais', url: '/jornais' },
            { texto: 'Explorar documentos', url: '/documentos' },
            { texto: 'Ver linha do tempo', url: '/timeline' },
            { texto: 'Ir para o arquivo', url: '/arquivo' },
          ]} 
        />
      </div>
    </div>
  );
}