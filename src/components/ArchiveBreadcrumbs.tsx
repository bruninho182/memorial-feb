import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

interface Crumb {
  label: string;
  to?: string;
}

interface ArchiveBreadcrumbsProps {
  items: Crumb[];
}

export default function ArchiveBreadcrumbs({ items }: ArchiveBreadcrumbsProps) {
  return (
    <nav className="flex items-center gap-1 text-sm text-feb-500 mb-6 flex-wrap" aria-label="Breadcrumb">
      <Link to="/" className="hover:text-dourado-600"><Home className="w-4 h-4" /></Link>
      {items.map((item, idx) => (
        <span key={idx} className="flex items-center gap-1">
          <ChevronRight className="w-3 h-3" />
          {item.to ? (
            <Link to={item.to} className="hover:text-dourado-600">{item.label}</Link>
          ) : (
            <span className="text-feb-800 font-medium">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}