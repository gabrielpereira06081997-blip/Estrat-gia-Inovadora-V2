import React from 'react';
import { TrendingUp } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="py-8 bg-black border-t border-gray-900">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-2">
            <TrendingUp className="text-brand-orange w-5 h-5" />
            <span className="text-lg font-bold text-white">
              Estratégia <span className="text-brand-orange">Inovadora</span>
            </span>
        </div>
        <p className="text-gray-600 text-sm">
            © {new Date().getFullYear()} Estratégia Inovadora. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
};

export default Footer;