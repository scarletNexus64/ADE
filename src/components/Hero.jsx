import React, { useEffect, useState } from 'react';
import logo from '../assets/logo-AED-2024-Fond Transparent.png';

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setIsVisible(true);

    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="accueil"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-white via-green-50/50 to-emerald-50/50"
    >
      {/* Advanced Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Gradient Orbs */}
        <div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-primary-300/40 to-emerald-300/40 rounded-full blur-3xl animate-float"
          style={{
            transform: `translate(${mousePosition.x * 0.02}px, ${mousePosition.y * 0.02}px)`
          }}
        ></div>
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-green-300/30 to-primary-400/30 rounded-full blur-3xl animate-float"
          style={{
            animationDelay: '1s',
            transform: `translate(${-mousePosition.x * 0.015}px, ${-mousePosition.y * 0.015}px)`
          }}
        ></div>

        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_110%)] opacity-20"></div>

        {/* Floating Icons */}
        <div className="absolute top-1/3 left-1/4 animate-float opacity-30">
          <span className="text-6xl">🌱</span>
        </div>
        <div className="absolute top-1/2 right-1/3 animate-float opacity-20" style={{ animationDelay: '0.5s' }}>
          <span className="text-5xl">🌍</span>
        </div>
        <div className="absolute bottom-1/3 right-1/4 animate-float opacity-25" style={{ animationDelay: '1.5s' }}>
          <span className="text-4xl">♻️</span>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-6xl mx-auto">
          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* Left Column - Text Content */}
            <div className="text-center lg:text-left space-y-8">
              {/* Badge */}
              <div
                className={`inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border border-primary-200 shadow-lg transition-all duration-1000 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'
                }`}
              >
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-primary-500"></span>
                </span>
                <span className="text-sm font-semibold text-gray-700">Agir pour l'environnement</span>
              </div>

              {/* Title */}
              <h1
                className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight transition-all duration-1000 delay-200 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
              >
                Action pour
                <br />
                <span className="relative inline-block">
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary-600 via-primary-500 to-emerald-500">
                    l'Environnement
                  </span>
                  <svg className="absolute -bottom-2 left-0 w-full" height="8" viewBox="0 0 300 8" fill="none">
                    <path d="M1 5.5C50 2.5 250 2.5 299 5.5" stroke="url(#gradient)" strokeWidth="3" strokeLinecap="round"/>
                    <defs>
                      <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#4a7c1b" />
                        <stop offset="100%" stopColor="#6fb43f" />
                      </linearGradient>
                    </defs>
                  </svg>
                </span>
                <br />
                et le Développement
              </h1>

              {/* Subtitle */}
              <p
                className={`text-base sm:text-lg md:text-xl text-gray-600 leading-relaxed transition-all duration-1000 delay-400 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
              >
                Agir ensemble pour protéger l'environnement et promouvoir les saines habitudes de vie au Québec 🌍
              </p>

              {/* CTA Buttons */}
              <div
                className={`flex flex-col sm:flex-row gap-3 sm:gap-4 transition-all duration-1000 delay-600 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
              >
                <button
                  onClick={() => scrollToSection('actions')}
                  className="group relative px-6 sm:px-8 py-3 sm:py-4 bg-primary-400 text-gray-900 rounded-2xl font-bold text-base sm:text-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:bg-primary-500"
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    <span>Découvrir nos actions</span>
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </span>
                </button>

                <button
                  onClick={() => scrollToSection('contact')}
                  className="group relative px-6 sm:px-8 py-3 sm:py-4 bg-white border-2 border-gray-300 text-gray-900 rounded-2xl font-bold text-base sm:text-lg transition-all duration-300 hover:bg-gray-50 hover:border-gray-400 hover:scale-105 hover:shadow-xl"
                >
                  <span className="flex items-center justify-center gap-2">
                    <span>Nous rejoindre</span>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
                    </svg>
                  </span>
                </button>
              </div>

              {/* Trust Indicators */}
              <div
                className={`flex flex-wrap items-center gap-4 sm:gap-6 pt-4 transition-all duration-1000 delay-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
              >
                {[
                  { icon: '✓', text: 'ONG Certifiée' },
                  { icon: '⭐', text: '+500 Membres' },
                  { icon: '🎯', text: '25+ Projets' },
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-2 text-xs sm:text-sm text-gray-600">
                    <span className="flex items-center justify-center w-5 h-5 sm:w-6 sm:h-6 bg-primary-100 text-primary-600 rounded-full text-xs font-bold">
                      {item.icon}
                    </span>
                    <span className="font-medium">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column - Visual Elements */}
            <div
              className={`relative transition-all duration-1000 delay-400 ${
                isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
              }`}
            >
              {/* Large Logo with Effects */}
              <div className="relative mx-auto max-w-md">
                {/* Glow rings */}
                <div className="absolute inset-0 bg-gradient-to-r from-primary-400 to-emerald-400 rounded-full blur-3xl opacity-20 animate-pulse"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-emerald-500 rounded-full blur-2xl opacity-30 animate-pulse" style={{ animationDelay: '1s' }}></div>

                {/* Main Logo Container */}
                <div className="relative bg-white/60 backdrop-blur-lg rounded-3xl p-12 shadow-2xl border border-white/60">
                  <img
                    src={logo}
                    alt="AED Logo"
                    className="w-full h-auto object-contain animate-float drop-shadow-2xl"
                  />
                </div>

                {/* Floating Stats Cards */}
                <div className="absolute -left-4 sm:-left-8 top-1/4 bg-white/90 backdrop-blur-md rounded-xl sm:rounded-2xl p-3 sm:p-4 shadow-xl border border-gray-100 animate-float">
                  <div className="text-2xl sm:text-3xl font-bold text-primary-600">500+</div>
                  <div className="text-[10px] sm:text-xs text-gray-600 font-medium">Sensibilisés</div>
                </div>

                <div className="absolute -right-4 sm:-right-8 bottom-1/3 bg-white/90 backdrop-blur-md rounded-xl sm:rounded-2xl p-3 sm:p-4 shadow-xl border border-gray-100 animate-float" style={{ animationDelay: '0.5s' }}>
                  <div className="text-2xl sm:text-3xl font-bold text-primary-600">10+</div>
                  <div className="text-[10px] sm:text-xs text-gray-600 font-medium">Communautés</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="flex flex-col items-center gap-2 animate-bounce">
          <span className="text-xs text-gray-500 font-medium">Découvrez plus</span>
          <svg
            className="w-6 h-6 text-primary-500"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </div>
      </div>
    </section>
  );
};

export default Hero;
