import { useState } from 'react';
import { X } from 'lucide-react';

interface Imagem {
  url: string;
  legenda: string;
  fonte?: string;
}

interface PhotoGalleryProps {
  imagens: Imagem[];
}

export default function PhotoGallery({ imagens }: PhotoGalleryProps) {
  const [lightbox, setLightbox] = useState<Imagem | null>(null);

  if (!imagens || imagens.length === 0) return null;

  return (
    <div className="mt-6">
      <h4 className="font-display text-lg font-bold text-militar-800 mb-3">Fotografias</h4>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {imagens.map((img, idx) => (
          <div
            key={idx}
            className="cursor-pointer group"
            onClick={() => setLightbox(img)}
          >
            <img
              src={img.url}
              alt={img.legenda}
              className="w-full h-40 object-cover rounded-lg border border-feb-200 group-hover:shadow-lg transition-shadow"
              loading="lazy"
            />
            <p className="text-xs text-feb-600 mt-1 truncate">{img.legenda}</p>
          </div>
        ))}
      </div>

      {lightbox && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4" onClick={() => setLightbox(null)}>
          <div className="max-w-4xl max-h-full" onClick={(e) => e.stopPropagation()}>
            <img src={lightbox.url} alt={lightbox.legenda} className="max-w-full max-h-[80vh] rounded-lg" />
            <p className="text-pergaminho mt-2 text-center">{lightbox.legenda}</p>
            {lightbox.fonte && <p className="text-feb-300 text-xs text-center">Fonte: {lightbox.fonte}</p>}
            <button className="absolute top-4 right-4 text-white" onClick={() => setLightbox(null)}><X size={32} /></button>
          </div>
        </div>
      )}
    </div>
  );
}