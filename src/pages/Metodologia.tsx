import { Shield, BookOpen, Search, CheckCircle, AlertTriangle, Users } from 'lucide-react';

export default function Metodologia() {
  return (
    <div className="min-h-screen">
      {/* Cabeçalho */}
      <div className="bg-militar-900 text-pergaminho py-16 border-b-2 border-dourado-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Shield className="w-12 h-12 text-dourado-400 mx-auto mb-4" />
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">Metodologia</h1>
          <p className="text-feb-300 text-lg max-w-2xl mx-auto">
            Como pesquisamos, organizamos e apresentamos a história da Força Expedicionária Brasileira.
          </p>
        </div>
      </div>

      {/* Conteúdo */}
      <div className="max-w-3xl mx-auto px-4 py-16 space-y-12">
        {/* Seção 1: Nossos princípios */}
        <section className="card-museu p-8">
          <div className="flex items-center gap-3 mb-4">
            <BookOpen className="w-7 h-7 text-militar-600" />
            <h2 className="font-display text-2xl font-bold text-militar-800">Princípios Editoriais</h2>
          </div>
          <ul className="space-y-3 text-feb-700">
            <li className="flex items-start gap-2">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <span><strong>Fontes confiáveis:</strong> utilizamos apenas documentos oficiais, livros de historiadores reconhecidos, arquivos públicos e entrevistas documentadas.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <span><strong>Transparência:</strong> toda informação histórica é acompanhada de sua fonte. Quando há dúvida, indicamos claramente.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <span><strong>Precisão:</strong> não inventamos datas, nomes, citações ou acontecimentos. A precisão histórica é mais importante que a quantidade de conteúdo.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <span><strong>Separação clara:</strong> diferenciamos documentos originais, transcrições, análises e reconstruções visuais.</span>
            </li>
          </ul>
        </section>

        {/* Seção 2: Como pesquisamos */}
        <section className="card-museu p-8">
          <div className="flex items-center gap-3 mb-4">
            <Search className="w-7 h-7 text-dourado-600" />
            <h2 className="font-display text-2xl font-bold text-militar-800">Como Pesquisamos</h2>
          </div>
          <p className="text-feb-700 leading-relaxed mb-4">
            Nossa pesquisa é baseada em fontes primárias e secundárias. Consultamos:
          </p>
          <ul className="list-disc list-inside space-y-2 text-feb-700">
            <li>Arquivo Histórico do Exército Brasileiro</li>
            <li>Arquivo Nacional</li>
            <li>Biblioteca Nacional</li>
            <li>Museu da FEB (Rio de Janeiro)</li>
            <li>Publicações acadêmicas e livros especializados</li>
            <li>Depoimentos de veteranos e familiares</li>
            <li>Jornais da época digitalizados</li>
            <li>Acervos internacionais (NARA, Imperial War Museum)</li>
          </ul>
        </section>

        {/* Seção 3: Níveis de informação */}
        <section className="card-museu p-8">
          <div className="flex items-center gap-3 mb-4">
            <Users className="w-7 h-7 text-blue-600" />
            <h2 className="font-display text-2xl font-bold text-militar-800">Níveis de Informação</h2>
          </div>
          <div className="space-y-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <h3 className="font-bold text-green-800">🟢 Fato documentado</h3>
              <p className="text-green-700 text-sm">Informação confirmada por múltiplas fontes independentes.</p>
            </div>
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <h3 className="font-bold text-yellow-800">🟡 Relato</h3>
              <p className="text-yellow-700 text-sm">Baseado em testemunho pessoal, podendo conter imprecisões naturais da memória.</p>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="font-bold text-blue-800">🔵 Interpretação</h3>
              <p className="text-blue-700 text-sm">Análise baseada em evidências, mas sujeita a debate historiográfico.</p>
            </div>
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <h3 className="font-bold text-gray-700">⚪ Informação incompleta</h3>
              <p className="text-gray-600 text-sm">Dados que não puderam ser totalmente verificados no momento.</p>
            </div>
          </div>
        </section>

        {/* Seção 4: Direitos autorais */}
        <section className="card-museu p-8">
          <div className="flex items-center gap-3 mb-4">
            <AlertTriangle className="w-7 h-7 text-amber-600" />
            <h2 className="font-display text-2xl font-bold text-militar-800">Direitos Autorais</h2>
          </div>
          <p className="text-feb-700 leading-relaxed">
            Respeitamos rigorosamente os direitos autorais. Utilizamos preferencialmente:
          </p>
          <ul className="list-disc list-inside mt-2 space-y-1 text-feb-700">
            <li>Materiais em domínio público</li>
            <li>Conteúdo com licenças Creative Commons</li>
            <li>Acervos institucionais com permissão</li>
            <li>Materiais cedidos por familiares</li>
          </ul>
          <p className="text-feb-700 mt-3">
            Se você identificar algum conteúdo que acredita violar direitos autorais, entre em contato para que possamos corrigir imediatamente.
          </p>
        </section>

        {/* Seção 5: Política de correções */}
        <section className="bg-feb-100 border border-feb-300 rounded-lg p-6 text-center">
          <h3 className="font-display text-xl font-bold text-militar-800 mb-2">Política de Correções</h3>
          <p className="text-feb-700">
            A história é um campo em constante revisão. Se você encontrar algum erro ou tiver informações adicionais, utilize o botão "Sugerir Correção" disponível nas páginas de conteúdo. Todas as sugestões serão avaliadas com seriedade.
          </p>
        </section>
      </div>
    </div>
  );
}