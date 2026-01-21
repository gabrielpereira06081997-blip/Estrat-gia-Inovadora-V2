import React from 'react';
import { XCircle, CheckCircle, TrendingDown, TrendingUp, AlertTriangle } from 'lucide-react';

const Comparison: React.FC = () => {
  return (
    <section id="metodo" className="py-20 bg-brand-dark relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            A diferença entre <span className="text-gray-600 line-through decoration-brand-orange/50 decoration-4">sobreviver</span> e <span className="text-brand-orange">liderar</span>.
          </h2>
          <p className="text-gray-400 text-lg">
            A maioria das empresas opera no caos. Nós trazemos a ordem.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Negative Side - Left */}
          <div className="bg-[#0A0A0A] border border-red-900/20 rounded-xl p-8 lg:p-12 relative overflow-hidden group">
            {/* Background Icon */}
            <AlertTriangle className="absolute top-10 right-10 w-48 h-48 text-red-900/5 rotate-12" />
            
            <div className="flex items-center gap-3 mb-8 relative z-10">
              <TrendingDown className="w-8 h-8 text-gray-500" />
              <h3 className="text-2xl font-bold text-gray-200">Sem Estratégia Inovadora</h3>
            </div>

            <ul className="space-y-6 relative z-10">
              <ListItemNegative text="Tentativa e erro constante, queimando caixa." />
              <ListItemNegative text="Dinheiro investido sem retorno previsível." />
              <ListItemNegative text="Falta de posicionamento e autoridade no mercado." />
              <ListItemNegative text="Vendas instáveis e crescimento travado." />
              <ListItemNegative text="Decisões baseadas puramente em 'achismo'." />
            </ul>
          </div>

          {/* Positive Side - Right */}
          <div className="bg-[#0F172A] border border-blue-900/30 rounded-xl p-8 lg:p-12 relative overflow-hidden shadow-2xl shadow-blue-900/10">
             {/* Background Icon */}
             <TrendingUp className="absolute top-10 right-10 w-48 h-48 text-blue-500/5 -rotate-12" />

            <div className="flex items-center gap-3 mb-8 relative z-10">
              <TrendingUp className="w-8 h-8 text-brand-orange" />
              <h3 className="text-2xl font-bold text-white">Com Estratégia Inovadora</h3>
            </div>

            <ul className="space-y-6 relative z-10">
              <ListItemPositive 
                title="Crescimento estruturado" 
                desc="Escalabilidade com previsibilidade." 
              />
              <ListItemPositive 
                title="Estratégia comercial clara" 
                desc="Processos definidos que convertem." 
              />
              <ListItemPositive 
                title="Posicionamento forte" 
                desc="Sua marca como referência no setor." 
              />
              <ListItemPositive 
                title="Marketing & Vendas integrados" 
                desc="Uma máquina única de receita." 
              />
              <ListItemPositive 
                title="Inteligência de Dados" 
                desc="Decisões guiadas por método." 
              />
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

const ListItemNegative = ({ text }: { text: string }) => (
  <li className="flex items-start gap-4 text-gray-400">
    <XCircle className="w-6 h-6 text-red-900/80 shrink-0 mt-0.5" />
    <span>{text}</span>
  </li>
);

const ListItemPositive = ({ title, desc }: { title: string, desc: string }) => (
  <li className="flex items-start gap-4">
    <CheckCircle className="w-6 h-6 text-brand-orange shrink-0 mt-1" />
    <div>
      <h4 className="font-bold text-white">{title}</h4>
      <p className="text-blue-200/60 text-sm">{desc}</p>
    </div>
  </li>
);

export default Comparison;