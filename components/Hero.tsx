import React from 'react';
import Button from './Button';

const Hero: React.FC = () => {
  return (
    <section id="inicio" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-4 overflow-hidden">
      {/* Background radial gradient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-brand-orange/10 rounded-full blur-[120px] -z-10 pointer-events-none" />

      <div className="max-w-4xl mx-auto text-center">
        {/* Pill Label */}
        <div className="inline-block mb-8">
          <div className="px-4 py-1.5 rounded-full border border-brand-orange/30 bg-brand-orange/10 backdrop-blur-sm">
            <span className="text-brand-orange text-xs font-bold tracking-wider uppercase flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-brand-orange animate-pulse"></span>
              Metodologia Validada
            </span>
          </div>
        </div>

        {/* Headline */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6">
          Pare de tentar no escuro.<br />
          <span className="text-brand-orange">Comece a crescer</span> com estratégia comprovada.
        </h1>

        {/* Subheadline */}
        <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
          Se você é empresário e já cansou de testar ideias, gastar dinheiro à toa e não
          ver resultado real, a <strong className="text-white">Estratégia Inovadora</strong> existe para mudar esse jogo.
        </p>

        {/* Quote Block */}
        <div className="max-w-2xl mx-auto mb-12 border-l-4 border-brand-orange/40 pl-6 text-left md:text-center md:border-l-0">
            <p className="text-gray-500 italic text-sm md:text-base">
            "Horas de pesquisa, cursos, tentativas frustradas, anúncios que não convertem. O problema não é falta de esforço — é falta de estratégia."
            </p>
        </div>

        {/* CTA */}
        <div className="flex flex-col items-center gap-4">
            <Button className="px-8 py-4 text-lg w-full md:w-auto uppercase tracking-wide">
            Quero crescer com método
            </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;