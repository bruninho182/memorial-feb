import { Link } from 'react-router-dom';
import { Shield } from 'lucide-react';

// Dados estáticos de exemplo (você pode substituir pelo conteúdo que quiser)
const exhibitionsData = [
  // {
  //   id: 1,
  //   slug: 'monte-castello',
  //   title: 'Monte Castello - A Batalha',
  //   description: 'Exposição completa sobre a mais famosa batalha da FEB.',
  // },
];

export default function Exhibitions() {
  return (
    <div className="min-h-screen">
      <div className="bg-militar-900 text-pergaminho py-16 border-b-2 border-dourado-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Shield className="w-12 h-12 text-dourado-400 mx-auto mb-4" />
          <h1 className="font-display text-4xl font-bold mb-4">Exposições</h1>
          <p className="text-feb-300">Exposições temáticas sobre a FEB</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-12">
        {exhibitionsData.length === 0 ? (
          <p className="text-center text-feb-500">Nenhuma exposição disponível no momento.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {exhibitionsData.map(ex => (
              <Link key={ex.id} to={`/exposicoes/${ex.slug}`} className="card-museu p-6 hover:shadow-lg transition-shadow">
                <h3 className="font-display text-xl font-bold text-militar-800 mb-2">{ex.title}</h3>
                <p className="text-feb-600 text-sm">{ex.description}</p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}