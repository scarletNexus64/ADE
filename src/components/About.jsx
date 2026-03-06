import React, { useEffect, useRef, useState } from 'react';

const About = () => {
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

  const values = [
    {
      icon: '🌱',
      title: 'Durabilité',
      description: 'Promouvoir des solutions durables pour un avenir meilleur',
      gradient: 'from-green-400 to-emerald-500',
    },
    {
      icon: '🤝',
      title: 'Collaboration',
      description: 'Travailler ensemble avec les communautés locales',
      gradient: 'from-blue-400 to-cyan-500',
    },
    {
      icon: '💡',
      title: 'Innovation',
      description: 'Adopter des approches novatrices pour l\'environnement',
      gradient: 'from-yellow-400 to-orange-500',
    },
    {
      icon: '🌍',
      title: 'Impact',
      description: 'Créer un impact positif et mesurable',
      gradient: 'from-purple-400 to-pink-500',
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="apropos"
      className="py-20 bg-gray-50 transition-colors duration-300"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            À Propos de l'AED
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-primary-400 mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Une organisation dédiée à la protection de l'environnement et au développement durable
          </p>
        </div>

        {/* Mission */}
        <div
          className={`mb-16 max-w-4xl mx-auto transition-all duration-1000 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="relative bg-gradient-to-br from-white to-primary-50/30 rounded-3xl shadow-xl p-8 md:p-12 border-2 border-primary-100 overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-primary-200/20 to-emerald-200/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-emerald-200/20 to-primary-200/20 rounded-full blur-3xl"></div>

            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-emerald-500 rounded-2xl flex items-center justify-center shadow-lg">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
                  Notre Mission
                </h3>
              </div>

              <div className="space-y-6">
                <p className="text-lg text-gray-700 leading-relaxed">
                  L'<span className="font-bold text-primary-700">Action pour l'Environnement et le Développement (AED)</span> est un organisme sans but lucratif créé en 2023 au Canada qui a pour mission de contribuer à la protection de l'environnement et la lutte contre les changements climatiques à travers les saines pratiques de vie.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Notre approche intègre l'éducation environnementale, la mobilisation communautaire et des actions concrètes sur le terrain. Nous travaillons en partenariat avec les citoyens, municipalités, les autres organismes sans but lucratifs et les ministères pour créer un impact durable.
                </p>

                {/* Stats inline */}
                <div className="grid grid-cols-1 xs:grid-cols-3 sm:grid-cols-3 gap-4 pt-6 border-t-2 border-primary-100">
                  {[
                    { value: '2023', label: 'Fondée en' },
                    { value: '15+', label: 'Partenaires' },
                    { value: '100%', label: 'Engagement' }
                  ].map((stat, index) => (
                    <div key={index} className="text-center py-2">
                      <div className="text-xl sm:text-2xl font-bold text-primary-600">{stat.value}</div>
                      <div className="text-xs text-gray-600 mt-1">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Values */}
        <div
          className={`mb-16 transition-all duration-1000 delay-400 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h3 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Nos Valeurs
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div
                key={index}
                className="group relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${value.gradient} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-500`}></div>

                {/* Icon */}
                <div className="relative text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                  {value.icon}
                </div>

                {/* Content */}
                <h4 className="relative text-xl font-bold text-gray-900 mb-3">
                  {value.title}
                </h4>
                <p className="relative text-gray-600 text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
