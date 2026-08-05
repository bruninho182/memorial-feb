import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Truck, BookOpen, Shield, Camera, Info } from 'lucide-react';
import vehiclesData from '../data/vehicles.json';
import PhotoGallery from '../components/PhotoGallery';
import ExploreMore from '../components/ExploreMore';

export default function VeiculoDetalhe() {
  const { slug } = useParams<{ slug: string }>();
  const veiculos: any[] = vehiclesData;
  const veiculo = veiculos.find((v: any) => v.slug === slug);

  if (!veiculo) return <div className="text-center py-20">Veículo não encontrado.</div>;

  return (
    <div className="min-h-screen">
      {/* Cabeçalho */}
      <div className="bg-militar-900 text-pergaminho py-12 border-b-2 border-dourado-600">
        <div className="max-w-4xl mx-auto px-4">
          <Link to="/veiculos" className="inline-flex items-center gap-2 text-feb-300 hover:text-dourado-300 mb-4">
            <ArrowLeft className="w-4 h-4" /> Voltar para Veículos
          </Link>
          <div className="flex items-center gap-4">
            <Truck className="w-12 h-12 text-blue-400" />
            <div>
              <h1 className="font-display text-3xl font-bold">{veiculo.nome}</h1>
              <p className="text-dourado-400">{veiculo.tipo} — Origem: {veiculo.origem}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-10 space-y-12">
        {/* Descrição */}
        <section>
          <h2 className="font-display text-2xl font-bold text-militar-800 mb-4 flex items-center gap-2">
            <Info className="w-6 h-6 text-dourado-500" /> Descrição
          </h2>
          <p className="text-feb-700 leading-relaxed">{veiculo.descricao}</p>
        </section>

        {/* Histórico */}
        {veiculo.historico && (
          <section>
            <h2 className="font-display text-2xl font-bold text-militar-800 mb-4 flex items-center gap-2">
              <BookOpen className="w-6 h-6 text-dourado-500" /> Histórico
            </h2>
            <p className="text-feb-700 leading-relaxed">{veiculo.historico}</p>
          </section>
        )}

        {/* Utilização pela FEB */}
        {veiculo.utilizacao_feb && (
          <section>
            <h2 className="font-display text-2xl font-bold text-militar-800 mb-4 flex items-center gap-2">
              <Shield className="w-6 h-6 text-dourado-500" /> Utilização pela FEB
            </h2>
            <p className="text-feb-700 leading-relaxed">{veiculo.utilizacao_feb}</p>
          </section>
        )}

        {/* Especificações Técnicas */}
        {veiculo.especificacoes && veiculo.especificacoes.length > 0 && (
          <section>
            <h2 className="font-display text-2xl font-bold text-militar-800 mb-4">Especificações Técnicas</h2>
            <div className="bg-feb-50 rounded-lg p-4 border border-feb-200">
              <table className="w-full text-sm">
                <tbody>
                  {veiculo.especificacoes.map((spec: any, idx: number) => (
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
        {veiculo.curiosidades && (
          <section>
            <h2 className="font-display text-2xl font-bold text-militar-800 mb-4 flex items-center gap-2">
              <Camera className="w-6 h-6 text-dourado-500" /> Curiosidades
            </h2>
            <p className="text-feb-700 leading-relaxed">{veiculo.curiosidades}</p>
          </section>
        )}

        {/* Galeria */}
        {veiculo.galeria && veiculo.galeria.length > 0 && (
          <section>
            <h2 className="font-display text-2xl font-bold text-militar-800 mb-4">Galeria de Imagens</h2>
            <PhotoGallery imagens={veiculo.galeria} />
          </section>
        )}

        {/* Fontes */}
        {veiculo.fontes && veiculo.fontes.length > 0 && (
          <section>
            <h2 className="font-display text-2xl font-bold text-militar-800 mb-4">Fontes</h2>
            <ul className="space-y-2 text-sm text-feb-600">
              {veiculo.fontes.map((f: any, idx: number) => (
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
            { texto: 'Ver todos os veículos', url: '/veiculos' },
            { texto: 'Explorar armamentos', url: '/armamentos' },
            { texto: 'Ver batalhas da FEB', url: '/batalhas' },
          ]}
        />
      </div>
    </div>
  );
}