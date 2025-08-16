import React from 'react';

const CTABanner = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contato');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 bg-slate-900 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl font-bold mb-6 leading-tight">
          Pronto para impulsionar sua carreira com dados e estratégia?
        </h2>
        
        <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
          Clique abaixo e agende seu kick-off com nossos consultores.
        </p>
        
        <button
          onClick={scrollToContact}
          className="group relative bg-gradient-to-r from-yellow-600 to-yellow-700 hover:from-yellow-700 hover:to-yellow-800 text-white px-16 py-6 rounded-3xl font-bold text-xl transition-all duration-300 hover:scale-105 shadow-2xl hover:shadow-yellow-500/25 overflow-hidden"
        >
          <span className="relative z-10">AGENDAR ATENDIMENTO</span>
          <div className="absolute inset-0 bg-gradient-to-r from-yellow-500 to-yellow-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </button>
      </div>
    </section>
  );
};

export default CTABanner;