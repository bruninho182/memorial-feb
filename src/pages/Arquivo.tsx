import { Shield, FileText, Mail, Camera, Newspaper, BookOpen } from 'lucide-react';
import RoomCard from '../components/RoomCard';

const secoes = [
  { numero: 1, titulo: 'Documentos', descricao: 'Relatórios, ordens, mapas e documentos oficiais da FEB.', icone: FileText, to: '/documentos', disponivel: true },
  { numero: 2, titulo: 'Cartas', descricao: 'Correspondências entre os pracinhas e suas famílias.', icone: Mail, to: '/cartas', disponivel: true },
  { numero: 3, titulo: 'Fotografias', descricao: 'Imagens históricas da campanha na Itália.', icone: Camera, to: '/fotografias', disponivel: true },
  { numero: 4, titulo: 'Jornais', descricao: 'Capas e notícias da época sobre a FEB.', icone: Newspaper, to: '/jornais', disponivel: true },
  { numero: 5, titulo: 'Biblioteca', descricao: 'Livros, artigos e referências para aprofundamento.', icone: BookOpen, to: '/biblioteca', disponivel: true },
];

export default function Arquivo() {
  return (
    <div className="min-h-screen">
      <div className="bg-militar-900 text-pergaminho py-16 border-b-2 border-dourado-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Shield className="w-12 h-12 text-dourado-400 mx-auto mb-4" />
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">Arquivo Histórico</h1>
          <p className="text-feb-300 text-lg max-w-2xl mx-auto">
            Explore documentos, cartas, fotografias, jornais e a biblioteca de referências sobre a Força Expedicionária Brasileira.
          </p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {secoes.map((s) => <RoomCard key={s.numero} {...s} />)}
        </div>
        <div className="mt-12 bg-feb-50 p-6 rounded-lg border border-feb-200 text-center">
          <p className="text-feb-700">Este arquivo está em constante crescimento. Muitos itens ainda estão em fase de pesquisa e incorporação.</p>
        </div>
      </div>
    </div>
  );
}