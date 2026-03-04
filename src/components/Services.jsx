import React, { useEffect, useRef, useState } from 'react';

const Services = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const actions = [
    {
      icon: '🌳',
      title: 'Reboisement',
      description: 'Plantation d\'arbres et restauration des écosystèmes forestiers',
      color: 'from-green-500 to-emerald-600',
    },
    {
      icon: '♻️',
      title: 'Gestion des Déchets',
      description: 'Systèmes de gestion durable pour l\'économie circulaire',
      color: 'from-blue-500 to-cyan-600',
    },
    {
      icon: '💧',
      title: 'Protection de l\'Eau',
      description: 'Conservation des ressources hydriques essentielles',
      color: 'from-cyan-500 to-blue-600',
    },
    {
      icon: '📚',
      title: 'Éducation',
      description: 'Sensibilisation aux enjeux environnementaux',
      color: 'from-purple-500 to-pink-600',
    },
    {
      icon: '🌾',
      title: 'Agriculture Durable',
      description: 'Pratiques agricoles respectueuses de l\'environnement',
      color: 'from-yellow-500 to-orange-600',
    },
    {
      icon: '⚡',
      title: 'Énergies Renouvelables',
      description: 'Solutions énergétiques propres et accessibles',
      color: 'from-amber-500 to-red-600',
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="actions"
      className="py-20 bg-white transition-colors duration-300 relative overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Nos Actions
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-primary-400 mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Nos interventions couvrent plusieurs domaines clés du développement durable
          </p>
        </div>

        {/* Actions Grid */}
        <div
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16 transition-all duration-1000 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {actions.map((action, index) => (
            <div
              key={index}
              className="group relative bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 overflow-hidden"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Animated Background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${action.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>

              {/* Icon */}
              <div className="relative mb-6">
                <div className="text-6xl transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 inline-block">
                  {action.icon}
                </div>
              </div>

              {/* Content */}
              <h3 className="relative text-2xl font-bold text-gray-900 mb-4 group-hover:text-primary-600 transition-colors duration-300">
                {action.title}
              </h3>
              <p className="relative text-gray-600 leading-relaxed">
                {action.description}
              </p>

              {/* Decorative Element */}
              <div className={`absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-br ${action.color} opacity-5 rounded-full blur-2xl transform translate-x-16 translate-y-16 group-hover:scale-150 transition-transform duration-500`}></div>
            </div>
          ))}
        </div>

        {/* CTA Box */}
        <div
          className={`max-w-4xl mx-auto transition-all duration-1000 delay-400 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="relative bg-gradient-to-r from-primary-50 to-emerald-50 rounded-2xl md:rounded-3xl p-6 sm:p-8 md:p-12 text-center overflow-hidden shadow-xl border-2 border-primary-200">
            <div className="relative z-10">
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 md:mb-4">
                Rejoignez-nous dans notre mission
              </h3>
              <p className="text-base sm:text-lg md:text-xl text-gray-700 mb-6 md:mb-8 max-w-2xl mx-auto">
                Ensemble, nous pouvons créer un impact positif durable sur notre environnement
              </p>
              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-primary-400 text-gray-900 px-8 sm:px-10 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg hover:bg-primary-500 transition-all duration-300 hover:scale-105 hover:shadow-xl"
              >
                S'engager avec nous
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
