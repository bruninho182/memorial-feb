import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Loader2 } from 'lucide-react';
import { data, DataType } from '../data';

type Resultado = {
  type: DataType;
  id: number;
  slug: string;
  nome: string;
  descricao: string;
  extra?: string;
};

export default function Pesquisa() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [resultados, setResultados] = useState<Resultado[]>([]);
  const [carregando, setCarregando] = useState(false);

  useEffect(() => {
    if (!query.trim()) {
      setResultados([]);
      return;
    }
    setCarregando(true);
    const term = query.toLowerCase();
    const results: Resultado[] = [];

    // Percorre todos os tipos de dados
    (Object.keys(data) as DataType[]).forEach(type => {
      const items = data[type] as any[];
      items.forEach(item => {
        const nome = item.nome || item.title || item.name || '';
        const desc = item.descricao || item.biografia || item.description || item.contexto || '';
        if (nome.toLowerCase().includes(term) || desc.toLowerCase().includes(term)) {
          results.push({
            type,
            id: item.id,
            slug: item.slug,
            nome,
            descricao: desc.slice(0, 150),
            extra: item.patente || item.tipo || item.rank || '',
          });
        }
      });
    });

    setResultados(results);
    setCarregando(false);
  }, [query]);

  const grouped = resultados.reduce((acc, r) => {
    if (!acc[r.type]) acc[r.type] = [];
    acc[r.type].push(r);
    return acc;
  }, {} as Record<string, Resultado[]>);

  const typeLabels: Record<string, string> = {
    battles: 'Batalhas',
    soldiers: 'Pracinhas',
    characters: 'Personagens',
    equipment: 'Equipamentos',
    weapons: 'Armamentos',
    vehicles: 'Veículos',
    documents: 'Documentos',
    letters: 'Cartas',
    photographs: 'Fotografias',
    newspapers: 'Jornais',
    books: 'Livros',
    sources: 'Fontes',
  };

  return (
    <div className="min-h-screen">
      <div className="bg-militar-900 text-pergaminho py-12 border-b-2 border-dourado-600">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="font-display text-3xl font-bold flex items-center gap-3"><Search className="text-dourado-400" /> Pesquisa no Memorial</h1>
          <form onSubmit={(e) => { e.preventDefault(); }} className="mt-6">
            <input
              type="text"
              value={query}
              onChange={(e) => setSearchParams({ q: e.target.value })}
              placeholder="Pesquisar por nome, batalha, local..."
              className="w-full px-4 py-3 rounded-lg bg-white text-feb-900 border-2 border-dourado-400 focus:ring-2 focus:ring-dourado-500"
              autoFocus
            />
          </form>
        </div>
      </div>
      <div className="max-w-5xl mx-auto px-4 py-10">
        {carregando && (
          <div className="flex justify-center py-20"><Loader2 className="w-10 h-10 text-militar-500 animate-spin" /></div>
        )}
        {!carregando && query && resultados.length === 0 && (
          <div className="text-center py-16">
            <p className="text-feb-600 text-xl">Nenhum resultado encontrado para "{query}".</p>
            <p className="text-feb-500 mt-2">Sugestões: verifique a ortografia ou tente um termo mais genérico.</p>
            <div className="mt-8 flex justify-center gap-4">
              <a href="/timeline" className="botao-museu">Linha do Tempo</a>
              <a href="/arquivo" className="botao-museu">Arquivo</a>
            </div>
          </div>
        )}
        {!carregando && Object.keys(grouped).length > 0 && (
          <div>
            <p className="text-feb-600 mb-6">{resultados.length} resultado(s) encontrado(s)</p>
            {Object.entries(grouped).map(([type, items]) => (
              <div key={type} className="mb-8">
                <h2 className="font-display text-xl font-bold text-militar-800 border-b border-feb-200 pb-2 mb-4">
                  {typeLabels[type] || type}
                </h2>
                <div className="space-y-3">
                  {items.map(item => (
                    <a
                      key={item.id}
                      href={`/${type}/${item.slug}`}
                      className="block card-museu p-4 hover:shadow-md transition-shadow"
                    >
                      <h3 className="font-bold text-militar-800">{item.nome}</h3>
                      {item.extra && <span className="text-sm text-dourado-600">{item.extra}</span>}
                      <p className="text-sm text-feb-600 mt-1">{item.descricao}</p>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
        {!query && (
          <div className="text-center py-16 text-feb-500">
            Digite um termo de pesquisa para explorar o acervo do memorial.
          </div>
        )}
      </div>
    </div>
  );
}