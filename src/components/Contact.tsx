import React, { useState } from 'react';
import { Mail, Phone, Instagram, MapPin } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    whatsapp: '',
    assunto: '',
    mensagem: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create email body with organized information
    const emailBody = `
NOVA MENSAGEM DO SITE - MEX'O HRTECH

DADOS DO CONTATO:
Nome: ${formData.nome}
E-mail: ${formData.email}
WhatsApp: ${formData.whatsapp}
Assunto: ${formData.assunto}

MENSAGEM:
${formData.mensagem}

---
Enviado através do formulário de contato do site
Data: ${new Date().toLocaleString('pt-BR')}
    `.trim();

    // Create mailto link
    const mailtoLink = `mailto:atendimento@mexhrtech.com?subject=Nova mensagem do site - ${formData.assunto}&body=${encodeURIComponent(emailBody)}`;
    
    // Open email client
    window.location.href = mailtoLink;
    
    // Show success message
    alert('Seu cliente de e-mail será aberto para enviar a mensagem. Se não abrir automaticamente, copie as informações e envie para atendimento@mexhrtech.com');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contato" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-6">
            Entre em Contato
          </h2>
          <p className="text-xl text-gray-600">
            Estamos prontos para transformar sua carreira
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h3 className="text-2xl font-bold text-slate-900 mb-8">
              Informações de Contato
            </h3>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-yellow-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-yellow-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 mb-1">E-mail</h4>
                  <a
                    href="mailto:atendimento@mexhrtech.com"
                    className="text-gray-600 hover:text-yellow-600 transition-colors duration-200"
                  >
                    atendimento@mexhrtech.com
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-yellow-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-yellow-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 mb-1">WhatsApp</h4>
                  <a
                    href="https://wa.me/5511981035979"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-600 hover:text-yellow-600 transition-colors duration-200"
                  >
                    (11) 98103-5979
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-yellow-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Instagram className="w-6 h-6 text-yellow-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 mb-1">Instagram</h4>
                  <a
                    href="https://instagram.com/mexhrtech"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-600 hover:text-yellow-600 transition-colors duration-200"
                  >
                    @mexpires
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="nome" className="block text-sm font-medium text-gray-700 mb-2">
                    Nome completo *
                  </label>
                  <input
                    type="text"
                    id="nome"
                    name="nome"
                    required
                    value={formData.nome}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-600 focus:border-transparent transition-colors duration-200"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    E-mail *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-600 focus:border-transparent transition-colors duration-200"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="whatsapp" className="block text-sm font-medium text-gray-700 mb-2">
                    WhatsApp *
                  </label>
                  <input
                    type="tel"
                    id="whatsapp"
                    name="whatsapp"
                    required
                    value={formData.whatsapp}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-600 focus:border-transparent transition-colors duration-200"
                  />
                </div>
                
                <div>
                  <label htmlFor="assunto" className="block text-sm font-medium text-gray-700 mb-2">
                    Assunto *
                  </label>
                  <select
                    id="assunto"
                    name="assunto"
                    required
                    value={formData.assunto}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-600 focus:border-transparent transition-colors duration-200"
                  >
                    <option value="">Selecione um serviço</option>
                    <option value="auditoria">Auditoria de Carreira</option>
                    <option value="curriculo">Currículo LGPD</option>
                    <option value="linkedin">Setup LinkedIn</option>
                    <option value="plataformas">Setup de Plataformas</option>
                    <option value="apresentacao">Apresentação a Recrutadores</option>
                    <option value="treinamento">Treinamento de Entrevistas</option>
                    <option value="outros">Outros</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="mensagem" className="block text-sm font-medium text-gray-700 mb-2">
                  Mensagem *
                </label>
                <textarea
                  id="mensagem"
                  name="mensagem"
                  required
                  rows={4}
                  value={formData.mensagem}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-600 focus:border-transparent transition-colors duration-200"
                />
              </div>

              <button
                type="submit"
                className="group relative w-full bg-gradient-to-r from-yellow-600 to-yellow-700 hover:from-yellow-700 hover:to-yellow-800 text-white px-8 py-4 rounded-2xl font-semibold transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-yellow-500/25 overflow-hidden"
              >
                <span className="relative z-10">Enviar mensagem</span>
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-500 to-yellow-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
            </form>

            <p className="text-sm text-gray-500 mt-4 leading-relaxed">
              Seus dados são usados apenas para retorno do contato, conforme nossa Política de Privacidade.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;