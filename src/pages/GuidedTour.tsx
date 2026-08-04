import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, X, Pause, Play } from 'lucide-react';
import TourProgress from '../components/TourProgress';
import MuseumRoom from '../components/MuseumRoom';

const salas = [
  { id: 'brasil-antes', titulo: 'O Brasil antes da guerra', descricao: 'Contexto político e social do Brasil nos anos 1940.' },
  { id: 'nascimento-feb', titulo: 'O nascimento da FEB', descricao: 'Criação e organização da Força Expedicionária Brasileira.' },
  { id: 'pracinha', titulo: 'O Pracinha', descricao: 'Quem era o soldado brasileiro que foi para a guerra.' },
  { id: 'viagem', titulo: 'A viagem', descricao: 'A travessia do Atlântico rumo à Itália.' },
  { id: 'chegada-italia', titulo: 'Chegada à Itália', descricao: 'Os primeiros passos em solo italiano.' },
  { id: 'monte-castello', titulo: 'Monte Castello', descricao: 'A batalha mais emblemática da FEB.' },
  { id: 'montese', titulo: 'Montese', descricao: 'Ofensiva da Primavera e combates decisivos.' },
  { id: 'fornovo', titulo: 'Fornovo', descricao: 'A rendição da 148ª Divisão Alemã.' },
  { id: 'retorno', titulo: 'O retorno', descricao: 'A volta dos pracinhas ao Brasil.' },
  { id: 'pos-guerra', titulo: 'Pós-guerra', descricao: 'O que aconteceu depois da guerra.' },
  { id: 'memoria', titulo: 'Memória', descricao: 'Preservação da história e legado.' },
];

export default function GuidedTour() {
  const { step } = useParams<{ step?: string }>();
  const navigate = useNavigate();
  const currentIndex = step ? salas.findIndex(s => s.id === step) : 0;
  const safeIndex = currentIndex >= 0 ? currentIndex : 0;
  const [paused, setPaused] = useState(false);

  const goTo = (index: number) => {
    if (index >= 0 && index < salas.length) {
      navigate(`/visita-guiada/${salas[index].id}`);
    }
  };

  const sair = () => navigate('/');

  return (
    <div className="min-h-screen bg-militar-950 text-pergaminho">
      <div className="bg-militar-900/95 sticky top-0 z-40 border-b border-dourado-700">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <button onClick={sair} className="flex items-center gap-2 text-feb-300 hover:text-dourado-300">
            <X className="w-5 h-5" /> Sair da visita
          </button>
          <div className="flex items-center gap-4">
            <span className="text-sm text-feb-400">Visita Guiada</span>
            <button onClick={() => setPaused(!paused)} className="text-feb-300 hover:text-dourado-300">
              {paused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
            </button>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => goTo(safeIndex - 1)} disabled={safeIndex === 0} className="p-2 hover:bg-militar-700 rounded disabled:opacity-30">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-sm">{safeIndex + 1} / {salas.length}</span>
            <button onClick={() => goTo(safeIndex + 1)} disabled={safeIndex === salas.length - 1} className="p-2 hover:bg-militar-700 rounded disabled:opacity-30">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
        <TourProgress current={safeIndex + 1} total={salas.length} />
      </div>

      <div className="max-w-5xl mx-auto px-4 py-12">
        {!paused ? (
          <MuseumRoom
            titulo={salas[safeIndex].titulo}
            descricao={salas[safeIndex].descricao}
            salaId={salas[safeIndex].id}
          />
        ) : (
          <div className="text-center py-20">
            <h2 className="font-display text-3xl mb-4">Visita pausada</h2>
            <button onClick={() => setPaused(false)} className="botao-dourado">Continuar</button>
          </div>
        )}
      </div>
    </div>
  );
}