import { Link } from 'react-router-dom';
import { FileText, Calendar } from 'lucide-react';

interface DocumentCardProps {
  slug: string;
  title: string;
  type: string;
  date: string;
}

export default function DocumentCard({ slug, title, type, date }: DocumentCardProps) {
  return (
    <Link to={`/documentos/${slug}`} className="card-museu p-5 flex gap-4 items-start hover:bg-feb-50 transition-colors group">
      <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-amber-200">
        <FileText className="w-6 h-6 text-amber-700" />
      </div>
      <div>
        <h4 className="font-bold text-militar-800 group-hover:text-dourado-700 transition-colors">{title}</h4>
        <p className="text-xs text-dourado-600">{type}</p>
        <p className="text-xs text-feb-500 flex items-center gap-1 mt-1"><Calendar className="w-3 h-3" /> {date}</p>
      </div>
    </Link>
  );
}