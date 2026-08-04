import { Link } from 'react-router-dom';
import { Shield, Map, Play, UserCheck, BookOpen, Camera } from 'lucide-react';

const experiencias = [
  {
    titulo: 'Visita Guiada',
    descricao: 'Percorra uma jornada narrativa pelas principais etapas da campanha da FEB.',
    icone: Play,
    to: '/visita-guiada',
  },
  {
    titulo: 'Jornada de um Pracinha',
    descricao: 'Acompanhe a história de um soldado brasileiro, do alistamento ao pós-guerra.',
    icone: UserCheck,
    to: '/pracinhas',
  },
  {
    titulo: 'Memorial',
    descricao: 'Homenagem aos brasileiros que serviram na FEB.',
    icone: Shield,
    to: '/memorial',
  },
  {
    titulo: 'Exposições',
    descricao: 'Exposições temáticas com documentos, fotos e relatos.',
    icone: BookOpen,
    to: '/exposicoes',
  },
  {
    titulo: 'Mapa da Campanha',
    descricao: 'Explore os locais por onde a FEB passou na Itália.',
    icone: Map,
    to: '/mapa',
  },
  {
    titulo: 'Galeria de Fotos',
    descricao: 'Navegue pelas fotografias históricas da campanha.',
    icone: Camera,
    to: '/fotografias',
  },
];

export default function Experiencias() {
  return (
    <div className="min-h-screen">
      <div className="bg-militar-900 text-pergaminho py-16 border-b-2 border-dourado-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Shield className="w-12 h-12 text-dourado-400 mx-auto mb-4" />
          <h1 className="font-display text-4xl font-bold mb-4">Experiências</h1>
          <p className="text-feb-300">Escolha como deseja explorar o Memorial da FEB</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {experiencias.map(exp => (
            <Link key={exp.to} to={exp.to} className="card-museu p-6 hover:shadow-lg transition-shadow group">
              <div className="w-12 h-12 bg-militar-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-dourado-100 transition-colors">
                <exp.icone className="w-6 h-6 text-militar-700" />
              </div>
              <h3 className="font-display text-xl font-bold text-militar-800 mb-2">{exp.titulo}</h3>
              <p className="text-feb-600 text-sm">{exp.descricao}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}