import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

interface MuseumRoomProps {
  titulo: string;
  descricao: string;
  salaId: string;
}

export default function MuseumRoom({ titulo, descricao, salaId }: MuseumRoomProps) {
  const [conteudo, setConteudo] = useState<any>(null);

  useEffect(() => {
    // Aqui você pode buscar dados específicos da sala no banco
    // Exemplo: buscar exposição relacionada, documentos, etc.
    setConteudo(null); // placeholder
  }, [salaId]);

  return (
    <div className="text-center">
      <h1 className="font-display text-4xl md:text-5xl font-bold mb-6 text-dourado-400">{titulo}</h1>
      <p className="text-xl text-feb-300 max-w-3xl mx-auto mb-12">{descricao}</p>
      
      {/* Conteúdo dinâmico da sala */}
      <div className="prose prose-invert max-w-none">
        <p className="text-feb-400">Conteúdo histórico desta sala será carregado aqui.</p>
        <p className="text-sm mt-4 text-feb-500">Esta é uma sala de demonstração. As informações históricas completas estão sendo preparadas.</p>
      </div>
      
      <div className="mt-12 text-sm text-feb-500">
        Fonte: Memorial Digital da FEB — em construção
      </div>
    </div>
  );
}