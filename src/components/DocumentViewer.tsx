import { useState } from 'react';
import { Maximize2, Minimize2, ZoomIn, ZoomOut, RotateCw, ChevronLeft, ChevronRight } from 'lucide-react';

interface DocumentViewerProps {
  imageUrl: string;
  title: string;
  pages?: string[]; // futuras páginas
}

export default function DocumentViewer({ imageUrl, title, pages }: DocumentViewerProps) {
  const [fullscreen, setFullscreen] = useState(false);
  const [zoom, setZoom] = useState(100);
  const [rotation, setRotation] = useState(0);
  const [currentPage, setCurrentPage] = useState(0);
  const allPages = pages && pages.length > 0 ? pages : [imageUrl];

  const handleZoomIn = () => setZoom(prev => Math.min(prev + 20, 300));
  const handleZoomOut = () => setZoom(prev => Math.max(prev - 20, 40));

  const viewerContent = (
    <div className={`relative bg-gray-900 flex items-center justify-center ${fullscreen ? 'fixed inset-0 z-50' : 'min-h-[400px] rounded-lg'}`}>
      <img
        src={allPages[currentPage]}
        alt={title}
        style={{ transform: `scale(${zoom / 100}) rotate(${rotation}deg)` }}
        className="max-w-full max-h-full object-contain transition-transform duration-200"
      />
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-black/60 rounded-full px-4 py-2 text-white">
        <button onClick={handleZoomOut} className="p-1 hover:bg-white/20 rounded"><ZoomOut className="w-4 h-4" /></button>
        <span className="text-sm">{zoom}%</span>
        <button onClick={handleZoomIn} className="p-1 hover:bg-white/20 rounded"><ZoomIn className="w-4 h-4" /></button>
        <button onClick={() => setRotation(prev => prev + 90)} className="p-1 hover:bg-white/20 rounded"><RotateCw className="w-4 h-4" /></button>
        <button onClick={() => setFullscreen(!fullscreen)} className="p-1 hover:bg-white/20 rounded">
          {fullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
        </button>
        {allPages.length > 1 && (
          <div className="flex items-center gap-1 ml-2 border-l border-white/30 pl-2">
            <button onClick={() => setCurrentPage(prev => Math.max(0, prev - 1))} className="p-1 hover:bg-white/20 rounded"><ChevronLeft className="w-4 h-4" /></button>
            <span className="text-sm">{currentPage + 1} / {allPages.length}</span>
            <button onClick={() => setCurrentPage(prev => Math.min(allPages.length - 1, prev + 1))} className="p-1 hover:bg-white/20 rounded"><ChevronRight className="w-4 h-4" /></button>
          </div>
        )}
      </div>
    </div>
  );

  return viewerContent;
}