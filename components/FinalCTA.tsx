import React from 'react';
import { Quote } from 'lucide-react';
import Button from './Button';

const FinalCTA: React.FC = () => {
  return (
    <section className="py-24 bg-brand-dark px-4">
      <div className="max-w-4xl mx-auto text-center">
        
        <Quote className="w-16 h-16 text-brand-orange mx-auto mb-8 fill-brand-orange opacity-80" />

        <h2 className="text-4xl md:text-6xl font-bold mb-4">
          Você não precisa tentar mais.
        </h2>
        <h2 className="text-4xl md:text-6xl font-bold text-blue-500 mb-12">
           Você precisa <span className="text-blue-500">executar certo</span>.
        </h2>

        <p className="text-gray-400 text-lg md:text-xl max-w-3xl mx-auto mb-16 leading-relaxed">
          "Negócios que crescem não dependem de sorte, tendência ou promessa milagrosa. Crescem porque operam com método, clareza e estratégia. É isso que entregamos."
        </p>

        <div className="bg-gradient-to-b from-[#111827] to-[#0A0E17] border border-blue-900/30 rounded-2xl p-10 md:p-16 relative overflow-hidden">
             {/* Glow effect at top */}
             <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-orange to-transparent opacity-50"></div>
             
             <div className="relative z-10">
                 <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                     Está pronto para sair do amadorismo?
                 </h3>
                 <p className="text-gray-500 mb-8">
                     Menos achismo. Mais resultado.
                 </p>
                 <Button className="w-full md:w-auto text-lg px-8 py-4">
                     Falar com a Estratégia Inovadora
                 </Button>
             </div>
        </div>

      </div>
    </section>
  );
};

export default FinalCTA;