import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import lettersData from '../data/letters.json';
import LetterViewer from '../components/LetterViewer';
import HistoricalNote from '../components/HistoricalNote';

export default function CartaDetalhe() {
  const { slug } = useParams<{ slug: string }>();
  const cartas: any[] = lettersData;
  const carta = cartas.find(c => c.slug === slug);

  if (!carta) return <div className="text-center py-20">Carta não encontrada.</div>;

  return (
    <div className="min-h-screen">
      <div className="bg-militar-900 text-pergaminho py-12 border-b-2 border-dourado-600">
        <div className="max-w-4xl mx-auto px-4">
          <Link to="/cartas" className="inline-flex items-center gap-2 text-feb-300 hover:text-dourado-300 mb-4">
            <ArrowLeft className="w-4 h-4" /> Voltar
          </Link>
          <h1 className="font-display text-3xl font-bold">{carta.title}</h1>
          <p className="text-feb-300">{carta.sender} → {carta.recipient} — {carta.date}</p>
        </div>
      </div>
      <div className="max-w-3xl mx-auto px-4 py-10">
        {carta.demonstracao && (
          <HistoricalNote>
            Esta é uma <strong>demonstração</strong>. O conteúdo real será substituído após pesquisa documental.
          </HistoricalNote>
        )}
        <LetterViewer
          imageUrl={carta.image}
          transcription={carta.transcription}
          title={carta.title}
        />
        {carta.context && (
          <div className="mt-6 p-4 bg-feb-50 rounded-lg border border-feb-200">
            <h3 className="font-bold text-militar-800">Contexto Histórico</h3>
            <p className="text-feb-700 mt-1">{carta.context}</p>
          </div>
        )}
      </div>
    </div>
  );
}