import React, { useState, useEffect } from 'react';
import { X, Cookie } from 'lucide-react';

const CookieBanner = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const cookieConsent = localStorage.getItem('cookieConsent');
    if (!cookieConsent) {
      setIsVisible(true);
    }
  }, []);

  const acceptCookies = () => {
    localStorage.setItem('cookieConsent', 'accepted');
    setIsVisible(false);
  };

  const rejectCookies = () => {
    localStorage.setItem('cookieConsent', 'rejected');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0">
           <Cookie className="w-6 h-6 text-yellow-600 mt-1" />
          </div>
          
          <div className="flex-1">
            <p className="text-sm text-gray-700 leading-relaxed">
              Usamos cookies para melhorar sua experiência de navegação e analisar o tráfego do site. 
              Ao continuar navegando, você concorda com nossa{' '}
              <a href="#" className="text-yellow-600 hover:underline">Política de Cookies</a>.
            </p>
          </div>
          
          <div className="flex items-center gap-3 flex-shrink-0">
            <button
              onClick={rejectCookies}
              className="text-sm text-gray-500 hover:text-gray-700 transition-colors duration-200"
            >
              Rejeitar
            </button>
            
            <button
              onClick={acceptCookies}
              className="bg-gradient-to-r from-yellow-600 to-yellow-700 hover:from-yellow-700 hover:to-yellow-800 text-white px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300"
            >
              Aceitar
            </button>
            
            <button
              onClick={rejectCookies}
              className="text-gray-400 hover:text-gray-600 transition-colors duration-200"
            >
              <X size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookieBanner;