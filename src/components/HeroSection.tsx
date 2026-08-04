import { Link } from 'react-router-dom'
import { ArrowRight, Shield } from 'lucide-react'

export default function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Fundo com textura */}
      <div className="absolute inset-0 bg-militar-950">
        {/* Gradiente sobreposto */}
        <div className="absolute inset-0 bg-gradient-to-b from-militar-950/80 via-militar-900/70 to-militar-950/90 z-10" />

        {/* Textura de papel envelhecido */}
        <div className="absolute inset-0 bg-papel-texture opacity-5 z-10" />

        {/* Imagem de fundo (placeholder histórico — FEB na Itália) */}
        <div
          className="absolute inset-0 bg-cover bg-center animate-slow-zoom"
          style={{
            backgroundImage: `url('https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Brasilian_Expeditionary_Force_em_动作_na_Itália.jpg/1280px-Brasilian_Expeditionary_Force_em_动作_na_Itália.jpg')`,
            filter: 'brightness(0.4) sepia(0.3)',
          }}
        />
      </div>

      {/* Conteúdo */}
      <div className="relative z-20 text-center px-4 max-w-5xl mx-auto">
        {/* Brasão decorativo */}
        <div className="mb-8 animate-fade-in">
          <div className="w-20 h-20 mx-auto bg-dourado-600/20 border-2 border-dourado-500/50 rounded-full
                        flex items-center justify-center backdrop-blur-sm">
            <Shield className="w-10 h-10 text-dourado-400" />
          </div>
        </div>

        {/* Linha decorativa superior */}
        <div className="w-32 h-0.5 bg-dourado-500 mx-auto mb-6 animate-fade-in" />

        {/* Subtítulo */}
        <p className="text-dourado-400 font-body text-sm md:text-base tracking-[0.3em] uppercase mb-4 animate-fade-in"
           style={{ animationDelay: '0.2s' }}>
          Força Expedicionária Brasileira
        </p>

        {/* Título principal */}
        <h1 className="font-display text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold
                     text-pergaminho tracking-tight mb-6 animate-slide-up"
            style={{ animationDelay: '0.3s' }}>
          MEMORIAL<br className="sm:hidden" /> DIGITAL<br />
          <span className="text-dourado-400">DA FEB</span>
        </h1>

        {/* Linha decorativa inferior */}
        <div className="w-32 h-0.5 bg-dourado-500 mx-auto mb-8 animate-fade-in"
             style={{ animationDelay: '0.4s' }} />

        {/* Frase */}
        <p className="font-display text-lg md:text-2xl text-feb-200 italic mb-4 animate-slide-up max-w-3xl mx-auto leading-relaxed"
           style={{ animationDelay: '0.5s' }}>
          "Uma viagem pela história dos brasileiros que atravessaram o Atlântico para lutar na Itália."
        </p>

        {/* Período */}
        <p className="text-dourado-500/70 font-mono text-sm mb-10 animate-fade-in"
           style={{ animationDelay: '0.6s' }}>
          1944 — 1945 | Campanha da Itália
        </p>

        {/* Botão CTA */}
        <div className="animate-slide-up" style={{ animationDelay: '0.7s' }}>
          <Link
            to="/timeline"
            className="group inline-flex items-center gap-3 px-8 py-4
                     bg-dourado-600 text-militar-950 font-bold text-lg rounded-md
                     border-2 border-dourado-500
                     hover:bg-dourado-500 hover:border-dourado-400
                     hover:scale-105 active:scale-95
                     transition-all duration-300
                     shadow-2xl hover:shadow-dourado-600/30"
          >
            <Shield className="w-5 h-5" />
            INICIAR VISITA
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Indicador de scroll */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-dourado-400/50 rounded-full flex items-start justify-center p-1">
            <div className="w-1.5 h-3 bg-dourado-400 rounded-full" />
          </div>
        </div>
      </div>
    </section>
  )
}