import React from 'react';

const About = () => {
  return (
    <section id="sobre" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold text-slate-900 mb-8 leading-tight">
              Combinamos dados, compliance e gente de verdade.
            </h2>
            
            <div className="prose prose-lg text-gray-700 leading-relaxed space-y-6">
              <p>
                A Mex'O HRTech nasceu durante a pandemia com o propósito de unir dados e comportamento 
                na construção de carreiras com propósito. Atuamos na estruturação estratégica de currículos, 
                perfis e apresentações profissionais para maximizar a empregabilidade de nossos clientes.
              </p>
              
              <p>
                Nossa abordagem combina engenharia de dados, comunicação assertiva e orientação humanizada 
                para vencer a triagem automatizada e brilhar nas entrevistas.
              </p>
            </div>
            
            <div className="mt-8 p-6 bg-yellow-50 rounded-2xl border-l-4 border-yellow-600">
              <p className="text-xl font-semibold text-yellow-900 italic">
                "Transformamos dados em decisões profissionais."
              </p>
            </div>
          </div>
          
          <div className="lg:pl-12">
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Equipe trabalhando"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-yellow-600/20 to-transparent rounded-2xl"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;