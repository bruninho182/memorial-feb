import { useState } from 'react';

interface LetterViewerProps {
  imageUrl: string;
  transcription: string;
  title: string;
}

export default function LetterViewer({ imageUrl, transcription, title }: LetterViewerProps) {
  const [showEnvelope, setShowEnvelope] = useState(true);
  const [animate, setAnimate] = useState(false);

  const handleOpen = () => {
    setAnimate(true);
    setTimeout(() => setShowEnvelope(false), 600);
  };

  return (
    <div className="relative">
      {showEnvelope ? (
        <div className={`bg-pergaminho border-2 border-feb-300 rounded-lg p-8 text-center cursor-pointer ${animate ? 'animate-pulse' : ''}`} onClick={handleOpen}>
          <div className="w-24 h-16 mx-auto bg-feb-200 rounded-t-lg relative overflow-hidden mb-4">
            <div className="absolute bottom-0 left-0 w-0 h-0 border-l-[48px] border-r-[48px] border-t-[40px] border-l-transparent border-r-transparent border-t-dourado-500" />
          </div>
          <p className="font-display text-lg text-militar-800 font-bold">{title}</p>
          <p className="text-feb-500 mt-2">Clique para abrir</p>
        </div>
      ) : (
        <div className="bg-pergaminho border border-feb-200 rounded-lg p-6 shadow-lg animate-fade-in">
          <div className="max-w-2xl mx-auto">
            <div className="mb-6 rounded-lg overflow-hidden shadow">
              <img src={imageUrl} alt="Carta" className="w-full h-auto" />
            </div>
            <div className="prose max-w-none">
              <h3 className="font-display text-xl font-bold text-militar-800 mb-2">Transcrição</h3>
              <p className="text-feb-800 leading-relaxed whitespace-pre-line">{transcription}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}