import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Calendar } from 'lucide-react';
import battlesData from '../data/battles.json';
import BattleTimeline from '../components/BattleTimeline';
import PhotoGallery from '../components/PhotoGallery';
import ExploreMore from '../components/ExploreMore';

export default function BatalhaDetalhe() {
  const { slug } = useParams<{ slug: string }>();
  const battles = Array.isArray(battlesData) ? battlesData : [];
  const batalha = battles.find(b => b.slug === slug);
  if (!batalha) return <div className="text-center py-20">Batalha não encontrada.</div>;

  return (
    <div className="min-h-screen">
      <div className="bg-militar-900 text-pergaminho py-12 border-b-2 border-dourado-600">
        <div className="max-w-5xl mx-auto px-4">
          <Link to="/batalhas" className="inline-flex items-center gap-2 text-feb-300 hover:text-dourado-300 mb-4"><ArrowLeft className="w-4 h-4" /> Voltar</Link>
          <h1 className="font-display text-4xl font-bold mb-2">{batalha.nome}</h1>
          <p className="text-dourado-400 text-lg italic">{batalha.subtitulo}</p>
          <div className="flex flex-wrap gap-4 mt-4 text-sm">
            <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {batalha.data_inicio} — {batalha.data_fim}</span>
            <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {batalha.local}</span>
          </div>
        </div>
      </div>
      <div className="max-w-5xl mx-auto px-4 py-10 space-y-10">
        <section>
          <h2 className="font-display text-2xl font-bold text-militar-800 mb-4">Contexto Histórico</h2>
          <p className="text-feb-700 leading-relaxed">{batalha.contexto}</p>
        </section>
        {batalha.cronologia && <BattleTimeline eventos={batalha.cronologia} />}
        <PhotoGallery imagens={batalha.imagens || []} />
        <ExploreMore sugestoes={[{ texto: 'Ver todas as batalhas', url: '/batalhas' }]} />
      </div>
    </div>
  );
}