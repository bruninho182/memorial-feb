import { useState } from 'react';
import { BookOpen, FileText, Globe, Archive, Search, Filter } from 'lucide-react';
import { data } from '../data';

type SourceType = 'livro' | 'documento' | 'site' | 'arquivo';

const typeIcons: Record<SourceType, typeof BookOpen> = {
  livro: BookOpen,
  documento: FileText,
  site: Globe,
  arquivo: Archive,
};

const typeLabels: Record<SourceType, string> = {
  livro: 'Livro',
  documento: 'Documento',
  site: 'Site',
  arquivo: 'Arquivo',
};

export default function Fontes() {
  const [filtroTexto, setFiltroTexto] = useState('');
  const [filtroTipo, setFiltroTipo] = useState<SourceType | 'todas'>('todas');

  const fontes = data.sources.filter(fonte => {
    const matchTexto =
      fonte.title.toLowerCase().includes(filtroTexto.toLowerCase()) ||
      (fonte.author && fonte.author.toLowerCase().includes(filtroTexto.toLowerCase()));
    const matchTipo = filtroTipo === 'todas' || fonte.type === filtroTipo;
    return matchTexto && matchTipo;
  });

  const tipos = ['todas', ...new Set(data.sources.map(f => f.type))] as (SourceType | 'todas')[];

  return (
    <div className="min-h-screen">
      {/* Cabeçalho */}
      <div className="bg-militar-900 text-pergaminho py-16 border-b-2 border-dourado-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <BookOpen className="w-12 h-12 text-dourado-400 mx-auto mb-4" />
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">Referências Históricas</h1>
          <p className="text-feb-300 text-lg max-w-2xl mx-auto">
            Todas as fontes utilizadas na construção deste memorial, organizadas e verificadas.
          </p>
        </div>
      </div>

      {/* Conteúdo */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Filtros */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 text-feb-400 w-5 h-5" />
            <input
              type="text"
              value={filtroTexto}
              onChange={(e) => setFiltroTexto(e.target.value)}
              placeholder="Pesquisar por título ou autor..."
              className="w-full pl-10 pr-4 py-2 border border-feb-300 rounded-lg bg-white focus:ring-2 focus:ring-dourado-400 focus:border-transparent"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-feb-500" />
            <select
              value={filtroTipo}
              onChange={(e) => setFiltroTipo(e.target.value as SourceType | 'todas')}
              className="border border-feb-300 rounded-lg px-3 py-2 bg-white text-feb-700"
            >
              <option value="todas">Todos os tipos</option>
              {Object.entries(typeLabels).map(([key, label]) => (
                <option key={key} value={key}>{label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Resultados */}
        {fontes.length > 0 ? (
          <div className="space-y-4">
            <p className="text-sm text-feb-500 mb-4">{fontes.length} fonte(s) encontrada(s)</p>
            {fontes.map((fonte, index) => {
              const Icon = typeIcons[fonte.type as SourceType] || FileText;
              return (
                <div key={fonte.id || index} className="card-museu p-5 flex gap-4 items-start hover:bg-feb-50 transition-colors">
                  <div className="w-10 h-10 bg-feb-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-militar-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-militar-800 truncate">{fonte.title}</h3>
                    {fonte.author && <p className="text-sm text-feb-600">{fonte.author}</p>}
                    <div className="flex flex-wrap gap-2 mt-2 text-xs">
                      <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full">
                        {typeLabels[fonte.type as SourceType] || fonte.type}
                      </span>
                      {fonte.year && (
                        <span className="px-2 py-0.5 bg-feb-100 text-feb-600 rounded-full">{fonte.year}</span>
                      )}
                      {fonte.publisher && (
                        <span className="px-2 py-0.5 bg-feb-100 text-feb-600 rounded-full truncate max-w-[200px]">
                          {fonte.publisher}
                        </span>
                      )}
                    </div>
                    {fonte.description && (
                      <p className="text-sm text-feb-700 mt-2">{fonte.description}</p>
                    )}
                    {fonte.url && (
                      <a
                        href={fonte.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-dourado-600 hover:underline mt-1 inline-block"
                      >
                        Acessar fonte →
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16">
            <BookOpen className="w-16 h-16 text-feb-300 mx-auto mb-4" />
            <p className="text-feb-600 text-xl">Nenhuma fonte encontrada com esses critérios.</p>
            <p className="text-feb-500 mt-2">Tente alterar os filtros ou limpar a pesquisa.</p>
          </div>
        )}

        {/* Aviso sobre demonstração */}
        <div className="mt-12 bg-amber-50 border border-amber-200 rounded-lg p-4 text-sm text-amber-800">
          <strong>Nota:</strong> Esta base de fontes está em construção. Muitas referências ainda estão sendo catalogadas e verificadas.
          As fontes marcadas como "demonstração" são placeholders e serão substituídas pelas referências reais.
        </div>
      </div>
    </div>
  );
}