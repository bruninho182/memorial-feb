import { Link } from 'react-router-dom';
import { Clock, Map, Swords, Users, Camera, Library, BookOpen, Shield } from 'lucide-react';
import MuseumEntrance from '../components/MuseumEntrance';
import RoomCard from '../components/RoomCard';

const salas = [
  { numero: 1, titulo: 'Linha do Tempo', descricao: 'Percorra os principais acontecimentos da participação brasileira na Segunda Guerra Mundial.', icone: Clock, to: '/timeline', disponivel: true },
  { numero: 2, titulo: 'Mapa da Campanha', descricao: 'Explore o mapa interativo da Itália e acompanhe o deslocamento das tropas brasileiras.', icone: Map, to: '/mapa', disponivel: true },
  { numero: 3, titulo: 'Batalhas', descricao: 'Conheça as principais batalhas da FEB.', icone: Swords, to: '/batalhas', disponivel: true },
  { numero: 4, titulo: 'Pracinhas', descricao: 'Descubra as histórias dos soldados brasileiros.', icone: Users, to: '/pracinhas', disponivel: true },
  { numero: 5, titulo: 'Galeria de Fotos', descricao: 'Fotografias históricas da campanha.', icone: Camera, to: '/fotografias', disponivel: true },
  { numero: 6, titulo: 'Biblioteca Histórica', descricao: 'Livros, documentos, jornais e outras fontes.', icone: Library, to: '/biblioteca', disponivel: true },
];

export default function Home() {
  return (
    <>
      <MuseumEntrance />
      <section className="py-16 md:py-24 bg-pergaminho textura-papel">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Shield className="w-12 h-12 text-dourado-500 mx-auto mb-6" />
          <h2 className="font-display text-3xl md:text-4xl font-bold text-militar-800 mb-6">
            Um Museu Digital Dedicado à Memória dos Pracinhas
          </h2>
          <div className="separador" />
          <p className="text-feb-700 text-lg leading-relaxed max-w-3xl mx-auto">
            Este memorial foi criado para preservar e divulgar a história da Força Expedicionária Brasileira...
          </p>
          <blockquote className="mt-8 font-display text-xl text-dourado-700 italic border-l-4 border-dourado-400 pl-6 max-w-2xl mx-auto">
            "Não deixar que a memória dos pracinhas seja esquecida."
          </blockquote>
        </div>
      </section>
      <section className="py-16 md:py-24 bg-feb-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-militar-800 mb-4">Salas do Memorial</h2>
            <div className="separador" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {salas.map(sala => <RoomCard key={sala.numero} {...sala} />)}
          </div>
        </div>
      </section>
    </>
  );
}