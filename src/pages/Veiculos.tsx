import { useState } from 'react';
import { Truck } from 'lucide-react';
import VehicleCard from '../components/VehicleCard';
import vehiclesData from '../data/vehicles.json';

export default function Veiculos() {
  const [filtro, setFiltro] = useState('');
  const veiculos = Array.isArray(vehiclesData) ? vehiclesData : [];
  const filtrados = veiculos.filter(v => (v.nome || '').toLowerCase().includes(filtro.toLowerCase()));

  return (
    <div className="min-h-screen">
      <div className="bg-militar-900 text-pergaminho py-16 border-b-2 border-dourado-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Truck className="w-12 h-12 text-dourado-400 mx-auto mb-4" />
          <h1 className="font-display text-4xl font-bold mb-4">Veículos e Transporte</h1>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-10">
        <input type="text" placeholder="Pesquisar..." value={filtro} onChange={e => setFiltro(e.target.value)} className="w-full max-w-md p-2 border rounded mb-8" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtrados.map(v => <VehicleCard key={v.id} slug={v.slug} nome={v.nome} tipo={v.tipo} origem={v.origem} />)}
        </div>
      </div>
    </div>
  );
}