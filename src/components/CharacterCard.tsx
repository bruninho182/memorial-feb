import { Link } from 'react-router-dom';
import { Award } from 'lucide-react';

interface CharacterCardProps {
  slug: string;
  nome: string;
  patente: string;
  funcao: string;
  categoria: string;
  photo_url?: string;   // nova prop
}

export default function CharacterCard({ slug, nome, patente, funcao, categoria, photo_url }: CharacterCardProps) {
  return (
    <Link to={`/personagens/${slug}`} className="card-museu p-5 text-center hover:shadow-lg transition-shadow">
      {photo_url ? (
        <img
          src={photo_url}
          alt={nome}
          className="w-20 h-20 mx-auto rounded-full object-cover border-2 border-dourado-400 mb-3"
          onError={(e) => {
            // Se a imagem não carregar, esconde e mostra o ícone
            (e.target as HTMLImageElement).style.display = 'none';
            (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden');
          }}
        />
      ) : null}
      <div className={`w-16 h-16 mx-auto bg-dourado-100 rounded-full flex items-center justify-center mb-3 ${photo_url ? 'hidden' : ''}`}>
        <Award className="w-8 h-8 text-dourado-600" />
      </div>
      <h3 className="font-display font-bold text-militar-800">{nome}</h3>
      <p className="text-sm text-dourado-700">{patente}</p>
      <p className="text-xs text-feb-600 mt-1">{funcao}</p>
    </Link>
  );
}