import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import SearchBar from '../components/SearchBar';
import BookCard from '../components/BookCard';
import ArchiveBreadcrumbs from '../components/ArchiveBreadcrumbs';
import { data } from '../data';

export default function Biblioteca() {
  const [filtro, setFiltro] = useState('');
  const livros = data.books.filter(l => l.title.toLowerCase().includes(filtro.toLowerCase()));

  return (
    <div className="min-h-screen">
      <div className="bg-militar-900 text-pergaminho py-12 border-b-2 border-dourado-600">
        <div className="max-w-4xl mx-auto px-4">
          <ArchiveBreadcrumbs items={[{ label: 'Arquivo', to: '/arquivo' }, { label: 'Biblioteca' }]} />
          <h1 className="font-display text-3xl font-bold flex items-center gap-3"><BookOpen className="text-dourado-400" /> Biblioteca</h1>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-10">
        <SearchBar onSearch={setFiltro} placeholder="Pesquisar livros..." />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {livros.map(livro => <BookCard key={livro.id} {...livro} />)}
        </div>
      </div>
    </div>
  );
}