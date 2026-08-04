import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Award } from 'lucide-react';
import soldiersData from '../data/soldiers.json';
import ExploreMore from '../components/ExploreMore';

export default function PracinhaDetalhe() {
  const { slug } = useParams<{ slug: string }>();
  const soldiers = Array.isArray(soldiersData) ? soldiersData : [];
  const soldado = soldiers.find(s => s.slug === slug);

  if (!soldado) return <div className="text-center py-20">Pracinha não encontrado.</div>;

  return (
    <div className="min-h-screen">
      <div className="bg-militar-900 text-pergaminho py-12 border-b-2 border-dourado-600">
        <div className="max-w-4xl mx-auto px-4">
          <Link to="/pracinhas" className="inline-flex items-center gap-2 text-feb-300 hover:text-dourado-300 mb-4"><ArrowLeft className="w-4 h-4" /> Voltar</Link>
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
            {soldado.photo_url ? (
              <img
                src={soldado.photo_url}
                alt={soldado.full_name}
                className="w-40 h-40 rounded-full object-cover border-4 border-dourado-400 shadow-lg"
              />
            ) : (
              <div className="w-40 h-40 bg-militar-700 rounded-full flex items-center justify-center text-4xl font-bold border-4 border-dourado-400">
                {soldado.full_name.charAt(0)}
              </div>
            )}
            <div className="text-center md:text-left">
              <h1 className="font-display text-3xl font-bold">{soldado.full_name}</h1>
              <p className="text-dourado-400 text-lg">{soldado.rank} — {soldado.unit || 'Unidade não informada'}</p>
              <p className="text-feb-300 text-sm flex items-center gap-1"><MapPin className="w-4 h-4" /> {soldado.birth_city}, {soldado.birth_state}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-10 space-y-8">
        <section>
          <h2 className="font-display text-2xl font-bold text-militar-800 mb-4">Biografia</h2>
          <p className="text-feb-700 leading-relaxed">{soldado.biography}</p>
        </section>

        {soldado.awards && soldado.awards.length > 0 && (
          <section>
            <h2 className="font-display text-2xl font-bold text-militar-800 mb-4 flex items-center gap-2">
              <Award className="w-6 h-6 text-dourado-500" /> Condecorações
            </h2>
            <ul className="space-y-2">
              {soldado.awards.map((medalha: string, index: number) => (
                <li key={index} className="flex items-start gap-3 text-feb-700">
                  <span className="text-dourado-500 mt-1">🎖️</span>
                  <span>{medalha}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        <ExploreMore sugestoes={[
          { texto: 'Ver todos os pracinhas', url: '/pracinhas' },
          { texto: 'Jornada deste pracinha', url: `/jornada/${soldado.slug}` },
        ]} />
      </div>
    </div>
  );
}