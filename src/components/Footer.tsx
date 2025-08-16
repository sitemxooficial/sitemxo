import React from 'react';
import { Mail, Phone, Instagram } from 'lucide-react';

const Footer = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navItems = [
    { label: 'Sobre', id: 'sobre' },
    { label: 'Soluções', id: 'solucoes' },
    { label: 'Diferenciais', id: 'diferenciais' },
    { label: 'Resultados', id: 'resultados' },
    { label: 'Equipe', id: 'equipe' },
    { label: 'Contato', id: 'contato' },
  ];

  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <img src="https://i.ibb.co/JjGnNr6R/Logo.png" alt="Mex'O HRTech" className="h-12 w-auto mb-6" />
            <p className="text-gray-400 leading-relaxed">
              Transformamos dados em decisões profissionais através de compliance, engenharia de dados e metodologia humanizada.
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-6">Links Rápidos</h3>
            <ul className="space-y-3">
              {navItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => scrollToSection(item.id)}
                    className="text-gray-400 hover:text-white transition-colors duration-200"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-6">Contatos</h3>
            <div className="space-y-4">
              <a
                href="mailto:atendimento@mexhrtech.com"
                className="flex items-center space-x-3 text-gray-400 hover:text-white transition-colors duration-200"
              >
                <Mail size={18} />
                <span>atendimento@mexhrtech.com</span>
              </a>
              
              <a
                href="https://wa.me/5511981035979"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 text-gray-400 hover:text-white transition-colors duration-200"
              >
                <Phone size={18} />
                <span>(11) 98103-5979</span>
              </a>
              
              <a
                href="https://instagram.com/mexhrtech"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 text-gray-400 hover:text-white transition-colors duration-200"
              >
                <Instagram size={18} />
                <span>@mexpires</span>
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2024 Mex'O HRTech. Todos os direitos reservados.
          </p>
          
          <div className="flex space-x-6 mt-4 sm:mt-0">
            <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">
              Política de Privacidade
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;