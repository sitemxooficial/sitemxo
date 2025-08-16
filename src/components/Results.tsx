import React from 'react';
import { TrendingUp, Users, Globe, Award, BarChart, Target } from 'lucide-react';

const Results = () => {
  const stats = [
    {
      icon: Award,
      number: '+15',
      label: 'anos de experiência combinada',
      sublabel: 'Auditoria, Compliance e Carreiras',
    },
    {
      icon: Users,
      number: '+50',
      label: 'empresas atendidas',
      sublabel: 'Papel, Celulose, Mineração, Serviços, Tecnologia',
    },
    {
      icon: Globe,
      number: '27',
      label: 'estados brasileiros',
      sublabel: 'ou 9 países latino-americanos',
    },
    {
      icon: TrendingUp,
      number: '+15 mil',
      label: 'profissionais recolocados',
      sublabel: 'com metodologia comprovada',
    },
    {
      icon: BarChart,
      number: '74%',
      label: 'tiveram promoção/aumento',
      sublabel: 'em até 12 meses',
    },
    {
      icon: Target,
      number: '92%',
      label: 'geraram entrevistas',
      sublabel: 'currículos/LinkedIn otimizados em < 30 dias',
    },
  ];

  return (
    <section id="resultados" className="py-20 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-6">
            Resultados e Alcance
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Números que comprovam a eficacidade da nossa metodologia
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div
                key={index}
                className="bg-slate-800/50 rounded-2xl p-8 text-center hover:bg-slate-800 transition-all duration-300 hover:scale-105 border border-slate-700/50"
              >
                <div className="w-16 h-16 bg-yellow-600/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <IconComponent className="w-8 h-8 text-yellow-400" />
                </div>
                
                <div className="text-4xl font-bold text-white mb-3">
                  {stat.number}
                </div>
                
                <h3 className="text-lg font-semibold text-gray-200 mb-2">
                  {stat.label}
                </h3>
                
                <p className="text-sm text-gray-400">
                  {stat.sublabel}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Results;