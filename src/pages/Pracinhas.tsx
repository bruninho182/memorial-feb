import { Shield, FileText } from 'lucide-react';

export default function Pracinhas() {
  return (
    <div className="min-h-screen bg-pergaminho flex items-center justify-center px-4">
      <div className="max-w-2xl w-full text-center">
        {/* Ícone decorativo */}
        <div className="w-20 h-20 mx-auto bg-dourado-100 rounded-full flex items-center justify-center mb-6">
          <Shield className="w-10 h-10 text-dourado-600" />
        </div>

        <h1 className="font-display text-4xl md:text-5xl font-bold text-militar-800 mb-4">
          Pracinhas da FEB
        </h1>

        <p className="text-feb-700 text-lg mb-8 max-w-xl mx-auto">
          A lista oficial dos militares que integraram a <strong>Força Expedicionária Brasileira</strong> está disponível no documento abaixo.
        </p>

        <a
          href="/docs/lista-pracinhas.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 px-8 py-4 bg-dourado-600 text-militar-950 font-bold text-lg rounded-md
                     border-2 border-dourado-500 hover:bg-dourado-500 transition-all duration-300 shadow-xl hover:scale-105"
        >
          <FileText className="w-6 h-6" />
          📄 Abrir Lista Completa (PDF)
        </a>

        <p className="mt-6 text-sm text-feb-500">
          O arquivo será aberto em uma nova aba do navegador.
        </p>
      </div>
    </div>
  );
}