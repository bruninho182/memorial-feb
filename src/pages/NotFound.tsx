import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-pergaminho flex items-center justify-center">
      <div className="text-center max-w-md px-4">
        <h1 className="font-display text-6xl font-bold text-militar-800 mb-4">404</h1>
        <h2 className="font-display text-2xl text-militar-600 mb-6">Esta página não foi encontrada no arquivo.</h2>
        <p className="text-feb-600 mb-8">Talvez ela tenha sido movida ou nunca tenha existido. Continue explorando nosso memorial.</p>
        <div className="flex gap-4 justify-center">
          <Link to="/" className="botao-museu">Início</Link>
          <Link to="/arquivo" className="botao-dourado">Arquivo</Link>
        </div>
      </div>
    </div>
  );
}