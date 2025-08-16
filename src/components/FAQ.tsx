import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: 'Formas de pagamento',
      answer: 'Aceitamos PIX via CNPJ 33.766.976/0001-29 e Cartão de Crédito. O pagamento é processado de forma segura e você recebe confirmação imediatamente.',
    },
    {
      question: 'Como funciona o processo?',
      answer: 'Nosso processo é dividido em etapas: Kick-off para entender seu perfil, auditoria completa da sua carreira atual, desenvolvimento de plano de ação personalizado, execução (currículo/LinkedIn/plataformas), ativação de networking estratégico e treinamento especializado para entrevistas.',
    },
    {
      question: 'Atendimentos online?',
      answer: 'Sim, todos os nossos atendimentos são realizados online através de videochamadas com compartilhamento de tela. Isso nos permite trabalhar em co-criação, proporcionando uma experiência mais interativa e personalizada, independente da sua localização.',
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-6">
            Perguntas Frequentes
          </h2>
          <p className="text-xl text-gray-600">
            Esclarecemos as principais dúvidas sobre nossos serviços
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-200"
              >
                <h3 className="text-lg font-semibold text-slate-900">
                  {faq.question}
                </h3>
                {openIndex === index ? (
                  <ChevronUp className="w-5 h-5 text-yellow-600 flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                )}
              </button>
              
              {openIndex === index && (
                <div className="px-8 pb-6">
                  <p className="text-gray-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;