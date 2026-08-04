import { useState } from 'react';
import { Users } from 'lucide-react';
import CharacterCard from '../components/CharacterCard';
import charactersData from '../data/characters.json';

export default function Personagens() {
  const [filtro, setFiltro] = useState('');
  const [categoriaFiltro, setCategoriaFiltro] = useState('');

  const chars = Array.isArray(charactersData) ? charactersData : [];
  const categorias = [...new Set(chars.map(c => c.category).filter(Boolean))] as string[];

  const personagensFiltrados = chars
    .filter(c => c.full_name && c.slug) // ignora registros inválidos
    .filter(c => {
      const nome = (c.full_name || '').toLowerCase();
      const categoria = c.category || '';
      return (
        nome.includes(filtro.toLowerCase()) &&
        (!categoriaFiltro || categoria === categoriaFiltro)
      );
    });

  return (
    <div className="min-h-screen">
      <div className="bg-militar-900 text-pergaminho py-16 border-b-2 border-dourado-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Users className="w-12 h-12 text-dourado-400 mx-auto mb-4" />
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">Personagens Históricos</h1>
          <p className="text-feb-300 text-lg max-w-2xl mx-auto">
            Comandantes, soldados, enfermeiras, médicos e outros integrantes que fizeram parte da história da FEB.
          </p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="flex flex-wrap gap-4 mb-8">
          <input
            type="text"
            placeholder="Pesquisar por nome..."
            value={filtro}
            onChange={(e) => setFiltro(e.target.value)}
            className="w-full max-w-md p-2 border border-feb-300 rounded-lg"
          />
          <select
            value={categoriaFiltro}
            onChange={(e) => setCategoriaFiltro(e.target.value)}
            className="border border-feb-300 rounded-lg px-3 py-2 bg-white text-feb-700"
          >
            <option value="">Todas as categorias</option>
            {categorias.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {personagensFiltrados.map(personagem => (
            <CharacterCard
              key={personagem.id}
              slug={personagem.slug}
              nome={personagem.full_name}
              patente={personagem.rank}
              funcao={personagem.role}
              categoria={personagem.category}
              photo_url={personagem.photo_url}
            />
          ))}
        </div>
        {personagensFiltrados.length === 0 && (
          <p className="text-center text-feb-500 py-10">Nenhum personagem encontrado com esses critérios.</p>
        )}
      </div>
    </div>
  );
}