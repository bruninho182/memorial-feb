import PDFViewer from '../components/PDFViewer';

export default function ListaPracinhasPDF() {
  return (
    <div className="min-h-screen">
      <div className="bg-militar-900 text-pergaminho py-16 border-b-2 border-dourado-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="font-display text-4xl font-bold mb-4">Lista de Pracinhas da FEB</h1>
          <p className="text-feb-300">Documento original com a relação de militares da Força Expedicionária Brasileira</p>
        </div>
      </div>
      <div className="py-8">
        <PDFViewer fileUrl="/docs/lista-pracinhas.pdf" />
      </div>
    </div>
  );
}