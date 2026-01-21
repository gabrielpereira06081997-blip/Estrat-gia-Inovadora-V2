import React from 'react';
import { PieChart, Shield, Layers, Megaphone, Users } from 'lucide-react';

const Solutions: React.FC = () => {
  const solutions = [
    {
      icon: <PieChart className="w-8 h-8 text-blue-400" />,
      title: "Estratégia Comercial",
      desc: "Processos de vendas validados e otimização de conversão para aumentar a receita."
    },
    {
      icon: <Shield className="w-8 h-8 text-blue-400" />,
      title: "Posicionamento de Marca",
      desc: "Construção de autoridade para que sua marca seja a escolha óbvia do mercado."
    },
    {
      icon: <Layers className="w-8 h-8 text-blue-400" />,
      title: "Marketing Estratégico",
      desc: "Campanhas focadas em performance e ROI, não apenas em métricas de vaidade."
    },
    {
      icon: <Megaphone className="w-8 h-8 text-blue-400" />,
      title: "Presença Digital",
      desc: "Gestão de tráfego pago e conteúdo alinhados com objetivos de negócio."
    },
    {
      icon: <Users className="w-8 h-8 text-brand-orange" />,
      title: "Assessoria Empresarial e Escala",
      desc: "Acompanhamento próximo para garantir que a execução siga o planejamento, corrigindo rotas e acelerando resultados.",
      highlight: true
    },
  ];

  return (
    <section id="solucoes" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <p className="text-white text-lg font-medium mb-2">Tudo o que um negócio precisa</p>
          <p className="text-white text-lg font-medium mb-6">para escalar de verdade.</p>
          <p className="text-gray-400 leading-relaxed">
            A <strong className="text-white">Estratégia Inovadora</strong> atua como um braço estratégico do seu negócio. Unimos visão empresarial, marketing, vendas e posicionamento em um único modelo de execução, focado em crescimento real e sustentável.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutions.map((item, index) => (
            <div 
              key={index} 
              className={`p-8 rounded-sm transition-all duration-300 hover:-translate-y-1 hover:bg-[#151f32] ${
                item.highlight ? 'md:col-span-2 lg:col-span-2 bg-[#161616]' : 'bg-[#0F131A]'
              }`}
            >
              <div className={`w-14 h-14 rounded-lg flex items-center justify-center mb-6 border ${
                item.highlight ? 'bg-brand-orange/10 border-brand-orange/20' : 'bg-blue-900/10 border-blue-900/20'
              }`}>
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Solutions;