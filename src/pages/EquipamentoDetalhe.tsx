import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Package, Shield, Camera, BookOpen, Info } from 'lucide-react';
import equipmentData from '../data/equipment.json';
import PhotoGallery from '../components/PhotoGallery';
import ExploreMore from '../components/ExploreMore';

export default function EquipamentoDetalhe() {
  const { slug } = useParams<{ slug: string }>();
  const items: any[] = equipmentData;
  const equip = items.find((e: any) => e.slug === slug);

  if (!equip) return <div className="text-center py-20">Equipamento não encontrado.</div>;

  return (
    <div className="min-h-screen">
      {/* Cabeçalho */}
      <div className="bg-militar-900 text-pergaminho py-12 border-b-2 border-dourado-600">
        <div className="max-w-4xl mx-auto px-4">
          <Link to="/equipamentos" className="inline-flex items-center gap-2 text-feb-300 hover:text-dourado-300 mb-4">
            <ArrowLeft className="w-4 h-4" /> Voltar para Equipamentos
          </Link>
          <div className="flex items-center gap-4">
            <Package className="w-12 h-12 text-dourado-400" />
            <div>
              <h1 className="font-display text-3xl font-bold">{equip.nome}</h1>
              <p className="text-dourado-400">{equip.tipo} — Origem: {equip.origem}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-10 space-y-12">
        {/* Descrição geral */}
        <section>
          <h2 className="font-display text-2xl font-bold text-militar-800 mb-4 flex items-center gap-2">
            <Info className="w-6 h-6 text-dourado-500" /> Descrição
          </h2>
          <p className="text-feb-700 leading-relaxed">{equip.descricao}</p>
        </section>

        {/* Histórico */}
        {equip.historico && (
          <section>
            <h2 className="font-display text-2xl font-bold text-militar-800 mb-4 flex items-center gap-2">
              <BookOpen className="w-6 h-6 text-dourado-500" /> Histórico
            </h2>
            <p className="text-feb-700 leading-relaxed">{equip.historico}</p>
          </section>
        )}

        {/* Utilização pela FEB */}
        {equip.utilizacao_feb && (
          <section>
            <h2 className="font-display text-2xl font-bold text-militar-800 mb-4 flex items-center gap-2">
              <Shield className="w-6 h-6 text-dourado-500" /> Utilização pela FEB
            </h2>
            <p className="text-feb-700 leading-relaxed">{equip.utilizacao_feb}</p>
          </section>
        )}

        {/* Especificações técnicas */}
        {equip.especificacoes && equip.especificacoes.length > 0 && (
          <section>
            <h2 className="font-display text-2xl font-bold text-militar-800 mb-4">Especificações Técnicas</h2>
            <div className="bg-feb-50 rounded-lg p-4 border border-feb-200">
              <table className="w-full text-sm">
                <tbody>
                  {equip.especificacoes.map((spec: any, idx: number) => (
                    <tr key={idx} className="border-b last:border-b-0">
                      <td className="py-2 font-medium text-militar-700 w-1/3">{spec.nome}</td>
                      <td className="py-2 text-feb-800">{spec.valor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Curiosidades */}
        {equip.curiosidades && (
          <section>
            <h2 className="font-display text-2xl font-bold text-militar-800 mb-4 flex items-center gap-2">
              <Camera className="w-6 h-6 text-dourado-500" /> Curiosidades
            </h2>
            <p className="text-feb-700 leading-relaxed">{equip.curiosidades}</p>
          </section>
        )}

        {/* Galeria */}
        {equip.galeria && equip.galeria.length > 0 && (
          <section>
            <h2 className="font-display text-2xl font-bold text-militar-800 mb-4">Galeria de Imagens</h2>
            <PhotoGallery imagens={equip.galeria} />
          </section>
        )}

        {/* Fontes */}
        {equip.fontes && equip.fontes.length > 0 && (
          <section>
            <h2 className="font-display text-2xl font-bold text-militar-800 mb-4">Fontes</h2>
            <ul className="space-y-2 text-sm text-feb-600">
              {equip.fontes.map((f: any, idx: number) => (
                <li key={idx}>
                  <span className="font-medium">{f.tipo.toUpperCase()}:</span> {f.descricao}
                  {f.ano && ` (${f.ano})`}
                  {f.url && <a href={f.url} target="_blank" rel="noopener noreferrer" className="text-dourado-600 hover:underline ml-1">[Acessar]</a>}
                </li>
              ))}
            </ul>
          </section>
        )}

        <ExploreMore
          sugestoes={[
            { texto: 'Ver todos os equipamentos', url: '/equipamentos' },
            { texto: 'Explorar uniformes', url: '/equipamentos/capacete-m1' },
            { texto: 'Visitar galeria de fotos', url: '/fotografias' },
          ]}
        />
      </div>
    </div>
  );
}