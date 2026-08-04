import { useState } from 'react';
import { Search } from 'lucide-react';

interface SearchBarProps {
  onSearch: (term: string) => void;
  placeholder?: string;
}

export default function SearchBar({ onSearch, placeholder = "Pesquisar..." }: SearchBarProps) {
  const [termo, setTermo] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(termo);
  };

  return (
    <form onSubmit={handleSubmit} className="relative max-w-md mb-8">
      <input
        type="text"
        value={termo}
        onChange={(e) => { setTermo(e.target.value); onSearch(e.target.value); }}
        placeholder={placeholder}
        className="w-full pl-10 pr-4 py-2 border border-feb-300 rounded-lg bg-white focus:ring-2 focus:ring-dourado-400 focus:border-transparent"
      />
      <Search className="absolute left-3 top-2.5 text-feb-400 w-5 h-5" />
    </form>
  );
}