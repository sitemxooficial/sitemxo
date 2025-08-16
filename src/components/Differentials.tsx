import React from 'react';
import { Database, Search, Users, Brain, Heart, CheckCircle } from 'lucide-react';

const Differentials = () => {
  const differentials = [
    {
      icon: Database,
      title: 'Engenharia de Dados + Compliance',
      description: 'LGPD e formato ATS-friendly para passar na triagem automatizada e aumentar taxa de aprovação.',
    },
    {
      icon: Search,
      title: 'Auditoria de Carreira exclusiva',
      description: 'Identificamos lacunas, traduzimos competências para linguagem de negócios e criamos narrativa estratégica.',
    },
    {
      icon: Users,
      title: 'Networking ativo com recrutadores',
      description: 'Jobhunters conectam diretamente com recrutadores do segmento certo.',
    },
    {
      icon: Brain,
      title: 'IA aplicada à recolocação',
      description: 'Perfis otimizados, vagas compatíveis e conexões inteligentes no LinkedIn com mensuração contínua.',
    },
    {
      icon: Heart,
      title: 'Tecnologia com humanidade',
      description: 'Atendimentos online, co-criação por tela compartilhada e personalização real.',
    },
  ];

  return (
    <section id="diferenciais" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-6">
            Nossos Diferenciais
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            O que nos torna únicos no mercado de recolocação profissional
          </p>
        </div>

        <div className="space-y-8">
          {differentials.map((differential, index) => {
            const IconComponent = differential.icon;
            return (
              <div
                key={index}
                className="flex items-start gap-6 p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group"
              >
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-yellow-50 rounded-2xl flex items-center justify-center group-hover:bg-yellow-100 group-hover:scale-110 transition-all duration-300">
                    <IconComponent className="w-8 h-8 text-yellow-600" />
                  </div>
                </div>
                
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-yellow-600 transition-colors duration-300">
                    {differential.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {differential.description}
                  </p>
                </div>

                <div className="flex-shrink-0">
                  <CheckCircle className="w-6 h-6 text-green-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Differentials;