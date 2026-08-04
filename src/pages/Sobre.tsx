import { Shield, BookOpen, Heart, Mail, Scale, Users } from 'lucide-react'

export default function Sobre() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-militar-900 text-pergaminho py-16 border-b-2 border-dourado-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Shield className="w-12 h-12 text-dourado-400 mx-auto mb-4" />
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Sobre o Projeto
          </h1>
          <p className="text-feb-300 text-lg">
            Conheça a missão, a metodologia e as pessoas por trás deste memorial digital.
          </p>
        </div>
      </div>

      {/* Conteúdo */}
      <div className="max-w-3xl mx-auto px-4 py-16 space-y-12">
        {/* Missão */}
        <section className="card-museu p-8">
          <div className="flex items-center gap-3 mb-4">
            <Heart className="w-7 h-7 text-red-500" />
            <h2 className="font-display text-2xl font-bold text-militar-800">Nossa Missão</h2>
          </div>
          <p className="text-feb-700 leading-relaxed">
            O <strong>Memorial Digital da Força Expedicionária Brasileira</strong> é um projeto independente
            e sem fins lucrativos dedicado a preservar, documentar e divulgar a história dos mais de 25 mil
            brasileiros que participaram da Campanha da Itália durante a Segunda Guerra Mundial.
          </p>
          <p className="text-feb-700 leading-relaxed mt-3">
            Nosso objetivo é criar um espaço digital que funcione como um verdadeiro museu histórico,
            onde qualquer pessoa possa aprender sobre a FEB de forma gratuita, acessível e respeitosa.
          </p>
        </section>

        {/* Metodologia */}
        <section className="card-museu p-8">
          <div className="flex items-center gap-3 mb-4">
            <BookOpen className="w-7 h-7 text-militar-600" />
            <h2 className="font-display text-2xl font-bold text-militar-800">Metodologia</h2>
          </div>
          <p className="text-feb-700 leading-relaxed">
            Todas as informações apresentadas neste memorial são baseadas em fontes documentadas,
            incluindo livros de historiadores reconhecidos, documentos oficiais do Exército Brasileiro,
            arquivos públicos, jornais da época e depoimentos de veteranos.
          </p>
          <p className="text-feb-700 leading-relaxed mt-3">
            Quando uma informação não pode ser confirmada com certeza, isso é explicitamente indicado.
            <strong> Nunca inventamos informações</strong> para preencher conteúdo. A precisão histórica
            é prioridade absoluta neste projeto.
          </p>
        </section>

        {/* Política de Correções */}
        <section className="card-museu p-8">
          <div className="flex items-center gap-3 mb-4">
            <Scale className="w-7 h-7 text-dourado-600" />
            <h2 className="font-display text-2xl font-bold text-militar-800">Política de Correções</h2>
          </div>
          <p className="text-feb-700 leading-relaxed">
            A história é um campo em constante revisão. Se você encontrar algum erro factual,
            imprecisão ou tiver informações adicionais que possam enriquecer este memorial,
            <strong> entre em contato conosco</strong>. Todas as sugestões serão avaliadas com
            seriedade e as correções serão feitas com base em fontes confiáveis.
          </p>
        </section>

        {/* Contato */}
        <section className="card-museu p-8">
          <div className="flex items-center gap-3 mb-4">
            <Mail className="w-7 h-7 text-militar-600" />
            <h2 className="font-display text-2xl font-bold text-militar-800">Contato</h2>
          </div>
          <p className="text-feb-700 leading-relaxed">
            Para sugestões, correções, contribuições ou parcerias, entre em contato pelo e-mail:
          </p>
          <a href="mailto:contato@memorialfeb.org" className="link-museu text-lg mt-2 inline-block">
            contato@memorialfeb.org
          </a>
        </section>

        {/* Créditos */}
        <section className="card-museu p-8">
          <div className="flex items-center gap-3 mb-4">
            <Users className="w-7 h-7 text-dourado-600" />
            <h2 className="font-display text-2xl font-bold text-militar-800">Créditos</h2>
          </div>
          <p className="text-feb-700 leading-relaxed">
            Este projeto é desenvolvido por voluntários apaixonados por história e tecnologia,
            com o apoio de historiadores, pesquisadores e familiares de veteranos da FEB.
          </p>
          <p className="text-feb-700 leading-relaxed mt-3">
            As imagens utilizadas neste memorial são provenientes de acervos públicos,
            como o Arquivo Nacional, o Exército Brasileiro e o Wikimedia Commons,
            sempre respeitando os direitos autorais e as licenças aplicáveis.
          </p>
        </section>

        {/* Disclaimer */}
        <div className="bg-feb-100 border border-feb-300 rounded-lg p-6 text-center">
          <p className="text-feb-700 font-medium">
            Este projeto é independente e possui finalidade exclusivamente educativa e histórica.
            Não possui vínculo institucional com as Forças Armadas ou qualquer órgão governamental.
          </p>
        </div>
      </div>
    </div>
  )
}