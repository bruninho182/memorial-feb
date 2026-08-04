import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface LinkSugestao {
  texto: string;
  url: string;
}

interface ExploreMoreProps {
  sugestoes: LinkSugestao[];
}

export default function ExploreMore({ sugestoes }: ExploreMoreProps) {
  return (
    <div className="mt-12 bg-feb-50 border border-feb-200 rounded-lg p-6">
      <h3 className="font-display text-xl font-bold text-militar-800 mb-4">Continue sua visita</h3>
      <ul className="space-y-2">
        {sugestoes.map((s, i) => (
          <li key={i}>
            <Link to={s.url} className="flex items-center gap-2 text-militar-700 hover:text-dourado-600 transition-colors">
              <ArrowRight className="w-4 h-4" />
              {s.texto}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}