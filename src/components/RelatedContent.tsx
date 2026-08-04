import { Link } from 'react-router-dom';
import { data, DataType } from '../data';

interface RelatedContentProps {
  type: DataType;
  ids: number[];
  title: string;
}

export default function RelatedContent({ type, ids, title }: RelatedContentProps) {
  if (!ids || ids.length === 0) return null;

  const items = data[type].filter((item: any) => ids.includes(item.id));
  if (items.length === 0) return null;

  return (
    <div className="mt-8">
      <h3 className="font-display text-xl font-bold text-militar-800 mb-4 border-b border-feb-200 pb-2">{title}</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((item: any) => (
          <Link
            key={item.id}
            to={`/${type}/${item.slug}`}
            className="card-museu p-3 text-sm hover:shadow-md transition-shadow"
          >
            <span className="font-medium text-militar-700">{item.nome || item.name}</span>
            {item.patente && <span className="text-feb-500 ml-2">({item.patente})</span>}
            {item.tipo && <span className="text-feb-500 ml-2">— {item.tipo}</span>}
          </Link>
        ))}
      </div>
    </div>
  );
}