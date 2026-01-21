import React, { useState } from 'react';
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';

interface TestimonialData {
  text: string;
  author: string;
  role: string;
  stars: number;
}

const testimonialsData: TestimonialData[] = [
  {
    text: "O nível de profissionalismo e clareza que eles trouxeram para o nosso comercial foi absurdo. Finalmente temos previsibilidade de caixa.",
    author: "Fernanda Lima",
    role: "Fundadora, FL Marketing",
    stars: 5
  },
  {
    text: "Confesso que o preço assusta no começo, é um investimento alto. Mas o retorno é garantido, a conta fecha rápido. Muito bom.",
    author: "Carlos Mendes",
    role: "Fundador, CM Logística",
    stars: 4
  },
  {
    text: "A metodologia transformou completamente nossa operação. Saímos da estagnação para o dobro do faturamento em 6 meses.",
    author: "Ricardo Souza",
    role: "CEO, TechSolutions",
    stars: 5
  },
  {
    text: "O valor inicial me deixou receosa, mas paguei pra ver. O ROI veio no 1º mês. Vale cada centavo, apesar do susto inicial com o preço.",
    author: "Juliana Costa",
    role: "Gestora de Vendas",
    stars: 4
  },
  {
    text: "Nunca vi uma consultoria tão prática. Sem enrolação, direto ao ponto que gera receita. Recomendo de olhos fechados.",
    author: "Amanda Oliveira",
    role: "Diretora Comercial",
    stars: 5
  }
];

const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);

  const nextTestimonial = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev + 1) % testimonialsData.length);
    setTimeout(() => setIsAnimating(false), 300);
  };

  const prevTestimonial = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length);
    setTimeout(() => setIsAnimating(false), 300);
  };

  const goToIndex = (index: number) => {
    if (isAnimating || index === currentIndex) return;
    setIsAnimating(true);
    setCurrentIndex(index);
    setTimeout(() => setIsAnimating(false), 300);
  };

  // Swipe handlers
  const minSwipeDistance = 50;

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;
    
    if (isLeftSwipe) {
      nextTestimonial();
    }
    if (isRightSwipe) {
      prevTestimonial();
    }
  };

  const current = testimonialsData[currentIndex];

  return (
    <section className="py-24 bg-brand-dark overflow-hidden select-none">
      <div className="max-w-5xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-5xl font-bold mb-4">
          Nós viemos para <span className="text-brand-orange">solucionar!</span>
        </h2>
        <p className="text-gray-400 mb-16 max-w-3xl mx-auto">
          Já gerenciamos centenas de milhões em tráfego, atuamos em mais de 1.000 projetos e ajudamos empresas a sair do amadorismo para operar em nível profissional.
        </p>

        <div 
          className="relative bg-[#0F1116] border border-gray-800 rounded-2xl p-8 md:p-16 max-w-4xl mx-auto transition-transform duration-300"
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          
          <button 
            onClick={prevTestimonial}
            className="absolute left-4 top-1/2 -translate-y-1/2 hidden md:flex items-center justify-center w-12 h-12 rounded-full bg-gray-800/50 hover:bg-brand-orange hover:text-white text-gray-400 transition-colors z-20"
            aria-label="Anterior"
          >
             <ChevronLeft size={28} />
          </button>
          
          <button 
            onClick={nextTestimonial}
            className="absolute right-4 top-1/2 -translate-y-1/2 hidden md:flex items-center justify-center w-12 h-12 rounded-full bg-gray-800/50 hover:bg-brand-orange hover:text-white text-gray-400 transition-colors z-20"
            aria-label="Próximo"
          >
             <ChevronRight size={28} />
          </button>

          <div className={`flex flex-col items-center transition-opacity duration-300 ${isAnimating ? 'opacity-40' : 'opacity-100'}`}>
            {/* Huge Quote Icon */}
            <div className="absolute top-8 left-8 text-gray-800 opacity-50">
                <Quote size={64} className="fill-current rotate-180" />
            </div>

            <div className="flex gap-1 mb-6">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star 
                  key={s} 
                  size={24} 
                  className={`${s <= current.stars ? 'fill-yellow-400 text-yellow-400' : 'text-gray-700'}`} 
                />
              ))}
            </div>

            <blockquote className="text-lg md:text-2xl font-medium text-gray-200 italic mb-10 relative z-10 max-w-2xl min-h-[160px] md:min-h-[120px] flex items-center justify-center">
              "{current.text}"
            </blockquote>

            <div className="text-center">
              <p className="font-bold text-white text-lg">{current.author}</p>
              <p className="text-gray-500 text-sm">{current.role}</p>
            </div>
          </div>
        </div>
        
        {/* Pagination Dots */}
        <div className="flex justify-center gap-2 mt-8">
            {testimonialsData.map((_, index) => (
                <button
                    key={index}
                    onClick={() => goToIndex(index)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                        index === currentIndex ? 'w-8 bg-brand-orange' : 'w-2 bg-gray-700 hover:bg-gray-600'
                    }`}
                    aria-label={`Ir para avaliação ${index + 1}`}
                />
            ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;