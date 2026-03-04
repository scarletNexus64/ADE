import React, { useEffect, useRef, useState } from 'react';
import flyerImage from '../assets/flyers.png';

const Projects = () => {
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

  const projects = [
    {
      title: 'Programme de Reboisement',
      description: 'Plantation de 5000 arbres avec participation communautaire',
      impact: '5000+ arbres plantés',
      status: 'En cours',
      color: 'blue',
    },
    {
      title: 'Sensibilisation Scolaire',
      description: 'Formation des jeunes aux enjeux climatiques',
      impact: '300+ élèves formés',
      status: 'Réalisé',
      color: 'green',
    },
    {
      title: 'Gestion des Déchets',
      description: 'Collecte et recyclage dans les quartiers urbains',
      impact: '2 tonnes collectées',
      status: 'En cours',
      color: 'blue',
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="projets"
      className="py-20 bg-gray-50  transition-colors duration-300"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900  mb-4">
            Nos Projets
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-primary-400 mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-gray-600  max-w-3xl mx-auto">
            Découvrez nos initiatives concrètes pour un développement durable
          </p>
        </div>

        {/* Projects Grid */}
        <div
          className={`grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 transition-all duration-1000 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-white  rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100  relative overflow-hidden"
            >
              {/* Status Badge */}
              <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-semibold ${
                project.status === 'En cours'
                  ? 'bg-blue-100 text-blue-700  '
                  : 'bg-green-100 text-green-700  '
              }`}>
                {project.status}
              </div>

              <h3 className="text-xl font-bold text-gray-900  mb-3 mt-6 pr-20">
                {project.title}
              </h3>
              <p className="text-gray-600  mb-4 leading-relaxed">
                {project.description}
              </p>

              {/* Impact */}
              <div className="flex items-center gap-2 mt-4 p-3 bg-primary-50  rounded-lg">
                <span className="text-2xl">📊</span>
                <span className="font-semibold text-primary-700 ">{project.impact}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Showcase */}
        <div
          className={`grid md:grid-cols-2 gap-8 md:gap-12 items-center max-w-6xl mx-auto transition-all duration-1000 delay-400 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {/* Image */}
          <div className="relative group order-2 md:order-1">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl md:rounded-3xl blur-2xl opacity-20 group-hover:opacity-30 transition-opacity duration-500"></div>
            <img
              src={flyerImage}
              alt="AED Flyer"
              className="relative rounded-2xl md:rounded-3xl shadow-2xl w-full transform group-hover:scale-105 transition-transform duration-500"
            />
          </div>

          {/* Text */}
          <div className="order-1 md:order-2">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900  mb-4 md:mb-6">
              Notre Approche
            </h3>
            <p className="text-base sm:text-lg text-gray-600  mb-6 md:mb-8 leading-relaxed">
              Nous adoptons une démarche participative plaçant les communautés au cœur de nos interventions.
            </p>

            <ul className="space-y-3 md:space-y-4">
              {[
                'Répondre aux besoins réels des populations',
                'Créer un impact durable et mesurable',
                'Renforcer les capacités locales',
                'Promouvoir l\'autonomisation communautaire',
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 bg-primary-500 text-white rounded-full flex items-center justify-center text-xs sm:text-sm font-bold mt-0.5">
                    ✓
                  </span>
                  <span className="text-sm sm:text-base text-gray-700 ">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
