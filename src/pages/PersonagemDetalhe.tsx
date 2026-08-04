import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Award } from 'lucide-react';
import charactersData from '../data/characters.json';

export default function PersonagemDetalhe() {
  const { slug } = useParams<{ slug: string }>();
  const chars = Array.isArray(charactersData) ? charactersData : [];
  const personagem = chars.find(p => p.slug === slug);

  if (!personagem) {
    return <div className="text-center py-20">Personagem não encontrado.</div>;
  }

  return (
    <div className="min-h-screen">
      {/* Cabeçalho */}
      <div className="bg-militar-900 text-pergaminho py-12 border-b-2 border-dourado-600">
        <div className="max-w-4xl mx-auto px-4">
          <Link to="/personagens" className="inline-flex items-center gap-2 text-feb-300 hover:text-dourado-300 mb-4">
            <ArrowLeft className="w-4 h-4" /> Voltar para Personagens
          </Link>
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
            {personagem.photo_url ? (
              <img
                src={personagem.photo_url}
                alt={personagem.full_name}
                className="w-40 h-40 rounded-full object-cover border-4 border-dourado-400 shadow-lg"
              />
            ) : (
              <div className="w-40 h-40 bg-militar-700 rounded-full flex items-center justify-center text-4xl font-bold border-4 border-dourado-400">
                {personagem.full_name.charAt(0)}
              </div>
            )}
            <div className="text-center md:text-left">
              <h1 className="font-display text-3xl font-bold">{personagem.full_name}</h1>
              <p className="text-dourado-400 text-lg">{personagem.rank} — {personagem.role}</p>
              <p className="text-feb-300 text-sm capitalize">{personagem.category}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Conteúdo */}
      <div className="max-w-4xl mx-auto px-4 py-10 space-y-8">
        <section>
          <h2 className="font-display text-2xl font-bold text-militar-800 mb-4">Biografia</h2>
          <p className="text-feb-700 leading-relaxed">{personagem.biography}</p>
        </section>

        {personagem.awards && personagem.awards.length > 0 && (
          <section>
            <h2 className="font-display text-2xl font-bold text-militar-800 mb-4 flex items-center gap-2">
              <Award className="w-6 h-6 text-dourado-500" /> Condecorações
            </h2>
            <ul className="space-y-2">
              {personagem.awards.map((medalha: string, index: number) => (
                <li key={index} className="flex items-start gap-3 text-feb-700">
                  <span className="text-dourado-500 mt-1">🎖️</span>
                  <span>{medalha}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {(personagem.birth_date || personagem.death_date) && (
          <section className="text-sm text-feb-500 border-t pt-4">
            {personagem.birth_date && <p>Nascimento: {new Date(personagem.birth_date + 'T00:00:00').toLocaleDateString('pt-BR')}</p>}
            {personagem.death_date && <p>Falecimento: {new Date(personagem.death_date + 'T00:00:00').toLocaleDateString('pt-BR')}</p>}
          </section>
        )}
      </div>
    </div>
  );
}