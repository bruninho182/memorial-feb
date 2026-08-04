import { Link } from 'react-router-dom';
import { BookOpen } from 'lucide-react';

interface BookCardProps {
  slug: string;
  title: string;
  author: string;
  year: number;
  cover: string;
  category: string;
}

export default function BookCard({ slug, title, author, year, cover, category }: BookCardProps) {
  return (
    <Link to={`/biblioteca/${slug}`} className="card-museu p-4 flex gap-4 hover:bg-feb-50 transition-colors group">
      <div className="w-20 h-28 bg-feb-200 rounded overflow-hidden flex-shrink-0">
        <img src={cover} alt={title} className="w-full h-full object-cover" />
      </div>
      <div>
        <h4 className="font-bold text-militar-800 group-hover:text-dourado-700">{title}</h4>
        <p className="text-sm text-feb-600">{author}</p>
        <p className="text-xs text-feb-500">{year} — {category}</p>
        <BookOpen className="w-4 h-4 text-feb-400 mt-1" />
      </div>
    </Link>
  );
}