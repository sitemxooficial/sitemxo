import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
        style={{ opacity: 0.5 }}
      >
        <source src="https://res.cloudinary.com/dis2easfx/video/upload/v1755034381/site_para_background_sess%C3%A3o_1_z49dbp.mp4" type="video/mp4" />
      </video>
      
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900/90 via-slate-900/85 to-blue-900/80 z-10" />
      
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-white">
            <div className="mb-8">
              <img 
                src="https://i.ibb.co/JjGnNr6R/Logo.png" 
                alt="Mex'O HRTech" 
                className="h-16 w-auto mb-8" 
              />
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-black mb-6 leading-tight tracking-tight">
              <span className="font-semibold">O que move</span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-300">
                carreiras
              </span>
              <span className="font-semibold">e nos motiva?</span>
            </h1>
            
            <div className="w-24 h-1 bg-gradient-to-r from-yellow-500 to-yellow-400 mb-8"></div>
            
            <h2 className="text-2xl lg:text-3xl font-semibold mb-8 text-yellow-200 leading-relaxed">
              Paixão por dados, compliance e performance humana.
            </h2>
            
            <p className="text-lg leading-relaxed mb-12 text-gray-200 max-w-2xl">
              Somos uma startup de Compliance e Engenharia de Dados especializada em posicionamento profissional. 
              Potencializamos a performance de candidatos com metodologia humanizada.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <button
                onClick={() => scrollToSection('contato')}
                className="group relative bg-gradient-to-r from-yellow-600 to-yellow-700 hover:from-yellow-700 hover:to-yellow-800 text-white px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 hover:scale-105 shadow-2xl hover:shadow-yellow-500/25 flex items-center justify-center gap-3 overflow-hidden"
              >
                <span className="relative z-10">Agendar atendimento</span>
                <ArrowRight size={20} className="relative z-10 group-hover:translate-x-1 transition-transform duration-300" />
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-500 to-yellow-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
              
              <a
                href="https://wa.me/5511981035979"
                target="_blank"
                rel="noopener noreferrer"
                className="group border-2 border-white/30 backdrop-blur-sm text-white hover:bg-white hover:text-slate-900 px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 hover:scale-105 flex items-center justify-center gap-3"
              >
                <span>Falar no WhatsApp</span>
                <MessageCircle size={20} className="group-hover:scale-110 transition-transform duration-300" />
              </a>
            </div>
            
            <p className="text-sm text-yellow-200/80 font-medium">
              
            </p>
          </div>
          
          {/* Right Content - Stats */}
          <div className="lg:pl-12">
            <div className="grid grid-cols-2 gap-6 mb-12 lg:mb-0">
              <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-6 border border-white/20">
                <div className="text-3xl font-bold text-white mb-2">+15 mil</div>
                <div className="text-yellow-200 text-sm">Profissionais recolocados</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-6 border border-white/20">
                <div className="text-3xl font-bold text-white mb-2">92%</div>
                <div className="text-yellow-200 text-sm">Taxa de aprovação</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-6 border border-white/20">
                <div className="text-3xl font-bold text-white mb-2">+50</div>
                <div className="text-yellow-200 text-sm">Empresas atendidas</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-6 border border-white/20">
                <div className="text-3xl font-bold text-white mb-2">27</div>
                <div className="text-yellow-200 text-sm">Estados brasileiros</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;