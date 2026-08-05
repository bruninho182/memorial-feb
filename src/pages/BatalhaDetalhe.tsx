import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Calendar, Shield, Quote, BookOpen } from 'lucide-react';
import battlesData from '../data/battles.json';
import BattleTimeline from '../components/BattleTimeline';
import BattleMap from '../components/BattleMap';
import PhotoGallery from '../components/PhotoGallery';
import ExploreMore from '../components/ExploreMore';

export default function BatalhaDetalhe() {
  const { slug } = useParams<{ slug: string }>();
  const battles: any[] = battlesData;
  const batalha = battles.find(b => b.slug === slug);

  if (!batalha) return <div className="text-center py-20">Batalha não encontrada.</div>;

  // Preparar pontos para o mapa (se houver cronologia, usar; senão, ponto central)
  const pontosMapa = batalha.cronologia?.length
    ? batalha.cronologia.map((ev: any) => ({
        lat: ev.coordenadas?.lat || batalha.coordenadas.lat,
        lng: ev.coordenadas?.lng || batalha.coordenadas.lng,
        title: ev.descricao.slice(0, 50),
        date: ev.data,
        descricao: ev.descricao,
      }))
    : [{ lat: batalha.coordenadas.lat, lng: batalha.coordenadas.lng, title: batalha.nome }];

  return (
    <div className="min-h-screen">
      {/* Cabeçalho */}
      <div className="bg-militar-900 text-pergaminho py-12 border-b-2 border-dourado-600">
        <div className="max-w-5xl mx-auto px-4">
          <Link to="/batalhas" className="inline-flex items-center gap-2 text-feb-300 hover:text-dourado-300 mb-4">
            <ArrowLeft className="w-4 h-4" /> Voltar para batalhas
          </Link>
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-2">{batalha.nome}</h1>
          {batalha.subtitulo && <p className="text-dourado-400 text-lg italic">{batalha.subtitulo}</p>}
          <div className="flex flex-wrap gap-4 mt-4 text-sm">
            <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {batalha.data_inicio} — {batalha.data_fim}</span>
            <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {batalha.local}</span>
            <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700">{batalha.status}</span>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-10 space-y-12">
        {/* Mapa Interativo */}
        <section>
          <h2 className="font-display text-2xl font-bold text-militar-800 mb-4 flex items-center gap-2">
            <MapPin className="w-6 h-6 text-dourado-500" /> Mapa da Batalha
          </h2>
          <BattleMap
            center={batalha.coordenadas}
            zoom={13}
            pontos={pontosMapa}
          />
        </section>

        {/* Contexto */}
        <section>
          <h2 className="font-display text-2xl font-bold text-militar-800 mb-4 flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-dourado-500" /> Contexto Histórico
          </h2>
          <p className="text-feb-700 leading-relaxed">{batalha.contexto}</p>
          <p className="text-feb-700 leading-relaxed mt-3"><strong>Importância:</strong> {batalha.importancia}</p>
        </section>

        {/* Cronologia */}
        {batalha.cronologia && batalha.cronologia.length > 0 && (
          <section>
            <h2 className="font-display text-2xl font-bold text-militar-800 mb-4">Cronologia da Batalha</h2>
            <BattleTimeline eventos={batalha.cronologia} />
          </section>
        )}

        {/* Análise Estratégica */}
        {batalha.analise_estrategica && (
          <section>
            <h2 className="font-display text-2xl font-bold text-militar-800 mb-4 flex items-center gap-2">
              <Shield className="w-6 h-6 text-dourado-500" /> Análise Estratégica
            </h2>
            <p className="text-feb-700 leading-relaxed">{batalha.analise_estrategica}</p>
          </section>
        )}

        {/* Unidades e Comandantes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="font-display text-xl font-bold text-militar-800 mb-3">Unidades Envolvidas</h3>
            <ul className="list-disc list-inside text-feb-700 space-y-1">
              {batalha.unidades_envolvidas.map((u: string, i: number) => <li key={i}>{u}</li>)}
            </ul>
          </div>
          <div>
            <h3 className="font-display text-xl font-bold text-militar-800 mb-3">Comandantes</h3>
            <ul className="list-disc list-inside text-feb-700 space-y-1">
              {batalha.comandantes.map((c: string, i: number) => <li key={i}>{c}</li>)}
            </ul>
          </div>
        </div>

        {/* Depoimentos */}
        {batalha.depoimentos && batalha.depoimentos.length > 0 && (
          <section>
            <h2 className="font-display text-2xl font-bold text-militar-800 mb-4 flex items-center gap-2">
              <Quote className="w-6 h-6 text-dourado-500" /> Depoimentos
            </h2>
            <div className="space-y-4">
              {batalha.depoimentos.map((dep: any, idx: number) => (
                <blockquote key={idx} className="bg-feb-50 border-l-4 border-dourado-400 p-4 italic text-feb-700">
                  <p>"{dep.texto}"</p>
                  <footer className="text-sm font-medium mt-2 text-feb-600">— {dep.autor}</footer>
                </blockquote>
              ))}
            </div>
          </section>
        )}

        {/* Galeria de imagens */}
        {batalha.galeria && batalha.galeria.length > 0 && (
          <section>
            <h2 className="font-display text-2xl font-bold text-militar-800 mb-4">Galeria de Imagens</h2>
            <PhotoGallery imagens={batalha.galeria} />
          </section>
        )}

        {/* Fontes */}
        {batalha.fontes && batalha.fontes.length > 0 && (
          <section>
            <h2 className="font-display text-2xl font-bold text-militar-800 mb-4">Fontes</h2>
            <ul className="space-y-2 text-sm text-feb-600">
              {batalha.fontes.map((f: any, idx: number) => (
                <li key={idx}>
                  <span className="font-medium">{f.tipo.toUpperCase()}:</span> {f.descricao}
                  {f.ano && ` (${f.ano})`}
                  {f.url && <a href={f.url} target="_blank" rel="noopener noreferrer" className="text-dourado-600 hover:underline ml-1">[Acessar]</a>}
                </li>
              ))}
            </ul>
          </section>
        )}

        <ExploreMore
          sugestoes={[
            { texto: 'Ver todas as batalhas', url: '/batalhas' },
            { texto: 'Explorar mapa da campanha', url: '/mapa' },
            { texto: 'Linha do tempo geral', url: '/timeline' },
          ]}
        />
      </div>
    </div>
  );
}