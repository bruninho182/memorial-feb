import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useCallback } from 'react';

interface Photo {
  image: string;
  title: string;
  date?: string;
  location?: string;
  description?: string;
  archive?: string;
  license?: string;
}

interface PhotoViewerProps {
  photos: Photo[];
  currentIndex: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export default function PhotoViewer({ photos, currentIndex, onClose, onNavigate }: PhotoViewerProps) {
  const photo = photos[currentIndex];

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') onClose();
    if (e.key === 'ArrowLeft') onNavigate(Math.max(0, currentIndex - 1));
    if (e.key === 'ArrowRight') onNavigate(Math.min(photos.length - 1, currentIndex + 1));
  }, [currentIndex, photos.length, onClose, onNavigate]);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [handleKeyDown]);

  if (!photo) return null;

  return (
    <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center" onClick={onClose}>
      <button className="absolute top-4 right-4 text-white p-2 hover:bg-white/20 rounded-full" onClick={onClose}><X className="w-6 h-6" /></button>
      <button className="absolute left-4 top-1/2 -translate-y-1/2 text-white p-2 hover:bg-white/20 rounded-full" onClick={(e) => { e.stopPropagation(); onNavigate(Math.max(0, currentIndex - 1)); }}><ChevronLeft className="w-8 h-8" /></button>
      <button className="absolute right-4 top-1/2 -translate-y-1/2 text-white p-2 hover:bg-white/20 rounded-full" onClick={(e) => { e.stopPropagation(); onNavigate(Math.min(photos.length - 1, currentIndex + 1)); }}><ChevronRight className="w-8 h-8" /></button>

      <div className="max-w-5xl max-h-full p-4" onClick={(e) => e.stopPropagation()}>
        <img src={photo.image} alt={photo.title} className="max-w-full max-h-[80vh] object-contain rounded-lg" />
        <div className="mt-4 text-pergaminho">
          <p className="font-bold text-lg">{photo.title}</p>
          {photo.date && <p className="text-sm text-feb-300">{photo.date} {photo.location && `— ${photo.location}`}</p>}
          {photo.description && <p className="text-sm mt-2">{photo.description}</p>}
          <div className="flex gap-4 mt-2 text-xs text-feb-400">
            {photo.archive && <span>Acervo: {photo.archive}</span>}
            {photo.license && <span>Licença: {photo.license}</span>}
          </div>
        </div>
      </div>
    </div>
  );
}