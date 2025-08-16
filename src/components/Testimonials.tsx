import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const Testimonials = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      name: 'Ana Silva',
      role: 'Gerente de Projetos',
      image: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=300',
      text: 'A consultoria foi fundamental para minha recolocação. Em apenas 3 semanas após otimizar meu LinkedIn, recebi 5 convites para entrevistas. A abordagem com dados realmente funciona!',
      rating: 5,
    },
    {
      name: 'Carlos Mendes',
      role: 'Analista de Sistemas',
      image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=300',
      text: 'Excelente trabalho! O currículo ficou muito mais assertivo e consegui passar na triagem da empresa dos sonhos. O suporte durante todo o processo foi excepcional.',
      rating: 5,
    },
    {
      name: 'Marina Costa',
      role: 'Especialista em Marketing',
      image: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=300',
      text: 'A auditoria de carreira me abriu os olhos para oportunidades que eu nem sabia que existiam. Hoje estou em uma posição 40% melhor remunerada. Recomendo!',
      rating: 5,
    },
    {
      name: 'Roberto Oliveira',
      role: 'Diretor Comercial',
      image: 'https://images.pexels.com/photos/2182973/pexels-photo-2182973.jpeg?auto=compress&cs=tinysrgb&w=300',
      text: 'Profissionalismo impecável. A metodologia humanizada fez toda a diferença no meu processo de transição de carreira. Resultados concretos em pouco tempo.',
      rating: 5,
    },
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const interval = setInterval(nextTestimonial, 5000);
    return () => clearInterval(interval);
  }, []);

  const scrollToContact = () => {
    const element = document.getElementById('contato');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="depoimentos" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-6">
            O que nossos clientes dizem
          </h2>
          <p className="text-xl text-gray-600">
            Depoimentos reais de profissionais que transformaram suas carreiras
          </p>
        </div>

        <div className="relative">
          <div className="bg-gray-50 rounded-3xl p-8 md:p-12 shadow-lg">
            <div className="flex items-center justify-center mb-6">
              {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
              ))}
            </div>

            <blockquote className="text-xl md:text-2xl text-gray-800 leading-relaxed text-center mb-8 italic">
              "{testimonials[currentTestimonial].text}"
            </blockquote>

            <div className="flex items-center justify-center space-x-4">
              <img
                src={testimonials[currentTestimonial].image}
                alt={testimonials[currentTestimonial].name}
                className="w-16 h-16 rounded-full object-cover"
              />
              <div className="text-center">
                <h4 className="font-bold text-slate-900">
                  {testimonials[currentTestimonial].name}
                </h4>
                <p className="text-gray-600">
                  {testimonials[currentTestimonial].role}
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors duration-200"
          >
            <ChevronLeft className="w-6 h-6 text-gray-600" />
          </button>

          <button
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors duration-200"
          >
            <ChevronRight className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        <div className="flex justify-center space-x-2 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentTestimonial(index)}
              className={`w-3 h-3 rounded-full transition-colors duration-200 ${
                index === currentTestimonial ? 'bg-yellow-600' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>

        <div className="text-center mt-12">
          <button
            onClick={scrollToContact}
            className="text-yellow-600 hover:text-yellow-700 font-semibold hover:underline transition-colors duration-200"
          >
            Ver mais depoimentos
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;