import React, { useState, useEffect } from 'react';

const CookieBanner = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    // Check if user has already accepted/rejected cookies
    const cookieConsent = localStorage.getItem('cookieConsent');
    if (!cookieConsent) {
      // Show banner after a short delay
      setTimeout(() => {
        setIsVisible(true);
        setIsAnimating(true);
      }, 1000);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookieConsent', 'accepted');
    setIsAnimating(false);
    setTimeout(() => setIsVisible(false), 300);
  };

  const handleReject = () => {
    localStorage.setItem('cookieConsent', 'rejected');
    setIsAnimating(false);
    setTimeout(() => setIsVisible(false), 300);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-[100] p-4 sm:p-6">
      <div
        className={`max-w-5xl mx-auto bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-gray-200 overflow-hidden transition-all duration-500 ${
          isAnimating ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
        }`}
      >
        <div className="relative p-6 sm:p-8">
          {/* Decorative gradient */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-500 via-emerald-500 to-primary-500"></div>

          <div className="grid md:grid-cols-[1fr,auto] gap-6 items-center">
            {/* Content */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-primary-100 to-emerald-100 rounded-2xl flex items-center justify-center">
                  <span className="text-2xl">🍪</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">
                    Nous utilisons des cookies
                  </h3>
                  <p className="text-sm text-gray-600">
                    Pour améliorer votre expérience
                  </p>
                </div>
              </div>

              <p className="text-sm text-gray-600 leading-relaxed">
                Nous utilisons des cookies pour analyser le trafic de notre site et améliorer votre expérience.
                En cliquant sur "Accepter", vous acceptez notre utilisation des cookies.
                <button className="text-primary-600 hover:text-primary-700 font-medium ml-1 underline">
                  En savoir plus
                </button>
              </p>

              {/* Cookie types */}
              <div className="flex flex-wrap gap-2 pt-2">
                {[
                  { label: 'Essentiels', icon: '✓', color: 'bg-green-100 text-green-700' },
                  { label: 'Analytiques', icon: '📊', color: 'bg-blue-100 text-blue-700' },
                  { label: 'Marketing', icon: '🎯', color: 'bg-purple-100 text-purple-700' },
                ].map((cookie, index) => (
                  <div
                    key={index}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium ${cookie.color}`}
                  >
                    <span>{cookie.icon}</span>
                    <span>{cookie.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row md:flex-col gap-3">
              <button
                onClick={handleAccept}
                className="group relative px-6 py-3 bg-gradient-to-r from-primary-600 to-primary-500 text-white rounded-2xl font-semibold text-sm overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-primary-200 whitespace-nowrap"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  <span>Accepter tout</span>
                  <span className="group-hover:scale-110 transition-transform">✓</span>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-primary-700 to-primary-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </button>

              <button
                onClick={handleReject}
                className="px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-2xl font-semibold text-sm transition-all duration-300 hover:scale-105 whitespace-nowrap"
              >
                Refuser tout
              </button>

              <button
                onClick={handleReject}
                className="px-6 py-3 bg-white border-2 border-gray-200 hover:border-gray-300 text-gray-700 rounded-2xl font-medium text-sm transition-all duration-300 hover:scale-105 whitespace-nowrap"
              >
                Personnaliser
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookieBanner;
