import { FileText, BookOpen, Globe, Archive } from 'lucide-react';

interface SourceCitationProps {
  type: 'livro' | 'documento' | 'site' | 'arquivo';
  title: string;
  author?: string;
  year?: number;
  publisher?: string;
}

const icons = { livro: BookOpen, documento: FileText, site: Globe, arquivo: Archive };

export default function SourceCitation({ type, title, author, year, publisher }: SourceCitationProps) {
  const Icon = icons[type];
  return (
    <div className="inline-flex items-center gap-2 px-3 py-1 bg-feb-100 text-feb-700 text-xs rounded-full border border-feb-300">
      <Icon className="w-3.5 h-3.5" />
      <span className="font-medium">{title}</span>
      {author && <span>— {author}</span>}
      {year && <span>({year})</span>}
    </div>
  );
}