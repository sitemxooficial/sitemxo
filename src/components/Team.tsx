import React from 'react';
import { Linkedin } from 'lucide-react';

const Team = () => {
  const team = [
    {
      name: 'Mex Pires',
      role: 'Fundador & Head de Estratégia',
      image: 'https://i.ibb.co/pj1bhXJ4/equipe-1.png',
    },
    {
      name: 'Melissa Linsener',
      role: 'Especialista em Compliance & LGPD',
      image: 'https://i.ibb.co/FbcwxnKp/equipe-2.png',
    },
  ];

  return (
    <section id="equipe" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-6">
            Nossa Equipe
          </h2>
          <p className="text-xl text-gray-600">
            Profissionais especializados em transformar carreiras
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {team.map((member, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group"
            >
              <div className="relative mb-6">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-32 h-32 rounded-full mx-auto object-cover border-4 border-yellow-100 group-hover:border-yellow-200 transition-colors duration-300"
                />
              </div>
              
              <h3 className="text-xl font-bold text-slate-900 mb-2">
                {member.name}
              </h3>
              
              <p className="text-gray-600 mb-4">
                {member.role}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;