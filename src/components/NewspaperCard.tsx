import { Link } from 'react-router-dom';
import { Newspaper } from 'lucide-react';

interface NewspaperCardProps {
  slug: string;
  name: string;
  date: string;
  title: string;
  cover: string;
}

export default function NewspaperCard({ slug, name, date, title, cover }: NewspaperCardProps) {
  return (
    <Link to={`/jornais/${slug}`} className="card-museu overflow-hidden group hover:shadow-lg transition-shadow">
      <div className="h-48 overflow-hidden">
        <img src={cover} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" loading="lazy" />
      </div>
      <div className="p-4">
        <h4 className="font-bold text-militar-800 group-hover:text-dourado-700 transition-colors">{title}</h4>
        <p className="text-xs text-feb-500 flex items-center gap-1 mt-1"><Newspaper className="w-3 h-3" /> {name}</p>
        <p className="text-xs text-feb-400">{date}</p>
      </div>
    </Link>
  );
}