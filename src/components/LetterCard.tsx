import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';

interface LetterCardProps {
  slug: string;
  title: string;
  sender: string;
  date: string;
}

export default function LetterCard({ slug, title, sender, date }: LetterCardProps) {
  return (
    <Link to={`/cartas/${slug}`} className="card-museu p-5 flex items-center gap-4 hover:shadow-lg transition-shadow group">
      <div className="w-14 h-14 bg-blue-50 rounded-full flex items-center justify-center flex-shrink-0">
        <Mail className="w-7 h-7 text-blue-600 group-hover:scale-110 transition-transform" />
      </div>
      <div>
        <h4 className="font-bold text-militar-800">{title}</h4>
        <p className="text-sm text-feb-600">{sender}</p>
        <p className="text-xs text-feb-500">{date}</p>
      </div>
    </Link>
  );
}