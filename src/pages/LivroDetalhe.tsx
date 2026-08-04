import { useParams } from 'react-router-dom';
import { data } from '../data';
import ArchiveBreadcrumbs from '../components/ArchiveBreadcrumbs';

export default function LivroDetalhe() {
  const { slug } = useParams<{ slug: string }>();
  const livro = data.books.find(l => l.slug === slug);
  if (!livro) return <div className="text-center py-20">Livro não encontrado.</div>;

  return (
    <div className="min-h-screen">
      <div className="bg-militar-900 text-pergaminho py-12 border-b-2 border-dourado-600">
        <div className="max-w-4xl mx-auto px-4">
          <ArchiveBreadcrumbs items={[{ label: 'Arquivo', to: '/arquivo' }, { label: 'Biblioteca', to: '/biblioteca' }, { label: livro.title }]} />
          <div className="flex gap-6 mt-4">
            <img src={livro.cover} alt={livro.title} className="w-32 h-44 object-cover rounded shadow-lg" />
            <div>
              <h1 className="font-display text-3xl font-bold">{livro.title}</h1>
              <p className="text-dourado-400">{livro.author}</p>
              <p className="text-feb-300">{livro.year} — {livro.publisher}</p>
              <p className="mt-2 text-sm">{livro.description}</p>
              {livro.isbn && <p className="text-xs text-feb-400 mt-2">ISBN: {livro.isbn}</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}