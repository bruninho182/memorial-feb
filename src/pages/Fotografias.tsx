import { useState } from 'react';
import { Camera } from 'lucide-react';
import SearchBar from '../components/SearchBar';
import PhotoCard from '../components/PhotoCard';
import PhotoViewer from '../components/PhotoViewer';
import photographsData from '../data/photographs.json';

export default function Fotografias() {
  const [filtro, setFiltro] = useState('');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const fotos = photographsData.filter(f =>
    f.title.toLowerCase().includes(filtro.toLowerCase())
  );

  return (
    <div className="min-h-screen">
      <div className="bg-militar-900 text-pergaminho py-12 border-b-2 border-dourado-600">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="font-display text-3xl font-bold flex items-center gap-3">
            <Camera className="text-dourado-400" /> Galeria de Fotografias
          </h1>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-10">
        <SearchBar onSearch={setFiltro} placeholder="Pesquisar fotos..." />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-8">
          {fotos.map((foto, idx) => (
            <PhotoCard
              key={foto.id}
              image={foto.file_url || foto.image}
              title={foto.title}
              onClick={() => setSelectedIndex(idx)}
            />
          ))}
        </div>
        {fotos.length === 0 && (
          <p className="text-center text-feb-500 py-10">Nenhuma fotografia encontrada.</p>
        )}
        {selectedIndex !== null && (
          <PhotoViewer
            photos={fotos.map(p => ({
              image: p.file_url || p.image,
              title: p.title,
              date: p.date,
              location: p.location,
              description: p.description,
              archive: p.archive,
              license: p.license,
            }))}
            currentIndex={selectedIndex}
            onClose={() => setSelectedIndex(null)}
            onNavigate={setSelectedIndex}
          />
        )}
      </div>
    </div>
  );
}