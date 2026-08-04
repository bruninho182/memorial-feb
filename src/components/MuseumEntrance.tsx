import { Link } from 'react-router-dom';
import { Shield, Map, BookOpen, Users, Play } from 'lucide-react';

export default function MuseumEntrance() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-militar-950">
      <div className="absolute inset-0 bg-gradient-to-b from-militar-950/80 via-militar-900/70 to-militar-950/90 z-10" />
      <div className="absolute inset-0 bg-papel-texture opacity-5 z-10" />
      <div className="relative z-20 text-center px-4 max-w-5xl mx-auto">
        <div className="mb-8 animate-fade-in">
          <div className="w-20 h-20 mx-auto bg-dourado-600/20 border-2 border-dourado-500/50 rounded-full flex items-center justify-center backdrop-blur-sm">
            <Shield className="w-10 h-10 text-dourado-400" />
          </div>
        </div>
        <p className="text-dourado-400 font-body text-sm md:text-base tracking-[0.3em] uppercase mb-4">Força Expedicionária Brasileira</p>
        <h1 className="font-display text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold text-pergaminho tracking-tight mb-6">
          MEMORIAL DIGITAL<br /><span className="text-dourado-400">DA FEB</span>
        </h1>
        <p className="font-display text-lg md:text-2xl text-feb-200 italic mb-10 max-w-3xl mx-auto leading-relaxed">
          A história dos brasileiros que atravessaram o Atlântico e participaram da Campanha da Itália.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/visita-guiada" className="group inline-flex items-center gap-3 px-8 py-4 bg-dourado-600 text-militar-950 font-bold text-lg rounded-md border-2 border-dourado-500 hover:bg-dourado-500 transition-all duration-300 shadow-2xl">
            <Play className="w-5 h-5" /> INICIAR VISITA GUIADA
          </Link>
          <Link to="/experiencias" className="inline-flex items-center gap-3 px-8 py-4 border-2 border-dourado-400 text-dourado-400 font-bold text-lg rounded-md hover:bg-dourado-400/10 transition-all duration-300">
            <Map className="w-5 h-5" /> EXPLORAR LIVREMENTE
          </Link>
        </div>
        <div className="flex flex-wrap gap-4 justify-center mt-8">
          <Link to="/pracinhas" className="text-feb-300 hover:text-dourado-300 text-sm flex items-center gap-1"><Users className="w-4 h-4" /> Buscar um pracinha</Link>
          <Link to="/arquivo" className="text-feb-300 hover:text-dourado-300 text-sm flex items-center gap-1"><BookOpen className="w-4 h-4" /> Pesquisar no arquivo</Link>
        </div>
      </div>
    </section>
  );
}