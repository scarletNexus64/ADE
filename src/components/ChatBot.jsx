import React, { useState, useRef, useEffect } from 'react';

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      type: 'bot',
      text: "Bonjour! 👋 Je suis l'assistant virtuel de l'AED. Comment puis-je vous aider aujourd'hui?",
      timestamp: new Date(),
    }
  ]);
  const [showQuestions, setShowQuestions] = useState(true);
  const messagesEndRef = useRef(null);

  const faqData = [
    {
      question: "Qu'est-ce que l'AED?",
      answer: "L'AED (Action pour l'Environnement et le Développement) est une organisation qui œuvre pour la protection de l'environnement et le développement durable au Burundi. Nous sensibilisons les communautés à l'importance de préserver notre planète. 🌍",
      keywords: ['aed', 'organisation', 'mission']
    },
    {
      question: "Comment puis-je rejoindre l'AED?",
      answer: "Vous pouvez nous rejoindre de plusieurs façons: en devenant membre, en participant à nos événements ou en soutenant nos projets. Contactez-nous via notre formulaire de contact ou par email à contact@aed-burundi.org 📧",
      keywords: ['rejoindre', 'membre', 'participer', 'inscription']
    },
    {
      question: "Quels sont vos domaines d'action?",
      answer: "Nous intervenons dans plusieurs domaines: reboisement 🌳, gestion des déchets ♻️, protection de l'eau 💧, éducation environnementale 📚, agriculture durable 🌾 et énergies renouvelables ⚡",
      keywords: ['actions', 'projets', 'domaines', 'activités']
    },
    {
      question: "Où êtes-vous situés?",
      answer: "Nous sommes basés à Bujumbura, au Burundi, mais nos actions touchent plusieurs communautés à travers le pays. 📍",
      keywords: ['localisation', 'adresse', 'situé', 'où']
    },
    {
      question: "Comment puis-je vous soutenir?",
      answer: "Vous pouvez nous soutenir par des dons, en participant à nos événements, en devenant bénévole ou en partageant notre mission. Chaque contribution compte! 💚",
      keywords: ['soutenir', 'aider', 'don', 'contribution', 'bénévole']
    },
    {
      question: "Organisez-vous des formations?",
      answer: "Oui! Nous organisons régulièrement des formations sur les enjeux environnementaux, la gestion durable des ressources et les pratiques écologiques. Consultez notre section Projets pour plus d'informations. 🎓",
      keywords: ['formation', 'éducation', 'apprentissage', 'atelier']
    },
    {
      question: "Combien de personnes avez-vous sensibilisées?",
      answer: "À ce jour, nous avons sensibilisé plus de 500 personnes, réalisé plus de 25 projets et impacté plus de 10 communautés! 📊",
      keywords: ['statistiques', 'chiffres', 'impact', 'résultats']
    },
    {
      question: "Comment vous contacter?",
      answer: "Vous pouvez nous contacter par email à contact@aed-burundi.org, par téléphone au +257 79 XXX XXX, ou via notre formulaire de contact sur le site. Nous sommes aussi sur les réseaux sociaux! 📱",
      keywords: ['contact', 'téléphone', 'email', 'joindre']
    }
  ];

  const quickActions = [
    { icon: '🌱', text: 'Nos actions', action: 'actions' },
    { icon: '🤝', text: 'Nous rejoindre', action: 'rejoindre' },
    { icon: '📧', text: 'Nous contacter', action: 'contact' },
    { icon: '💡', text: 'En savoir plus', action: 'apropos' },
  ];

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleQuestionClick = (faq) => {
    // Add user question
    const userMessage = {
      type: 'user',
      text: faq.question,
      timestamp: new Date(),
    };

    // Add bot response with delay
    setTimeout(() => {
      const botMessage = {
        type: 'bot',
        text: faq.answer,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, userMessage, botMessage]);
      setShowQuestions(true);
    }, 500);

    setMessages(prev => [...prev, userMessage]);
    setShowQuestions(false);
  };

  const handleQuickAction = (action) => {
    const element = document.getElementById(action);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  const resetChat = () => {
    setMessages([
      {
        type: 'bot',
        text: "Bonjour! 👋 Je suis l'assistant virtuel de l'AED. Comment puis-je vous aider aujourd'hui?",
        timestamp: new Date(),
      }
    ]);
    setShowQuestions(true);
  };

  return (
    <>
      {/* Chat Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-[60] group transition-all duration-300"
          aria-label="Ouvrir le chat"
        >
          {/* Pulse animation */}
          <span className="absolute inset-0 rounded-full bg-gradient-to-r from-primary-500 to-emerald-500 animate-ping opacity-30"></span>

          <div className="relative w-16 h-16 bg-gradient-to-r from-primary-600 to-primary-500 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform duration-300">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>

            {/* Notification badge */}
            <span className="absolute -top-1 -right-1 w-6 h-6 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center animate-bounce">
              1
            </span>
          </div>
        </button>
      )}

      {/* Chat Window */}
      <div
        className={`fixed bottom-6 right-6 z-50 w-[95vw] max-w-md transition-all duration-500 ${
          isOpen ? 'scale-100 opacity-100' : 'scale-0 opacity-0 pointer-events-none'
        }`}
        style={{ transformOrigin: 'bottom right' }}
      >
        <div className="bg-white rounded-3xl shadow-2xl border border-gray-200 overflow-hidden flex flex-col h-[600px] max-h-[80vh]">
          {/* Header */}
          <div className="relative bg-white border-b-2 border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-emerald-500 rounded-full flex items-center justify-center shadow-lg">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></span>
                </div>
                <div>
                  <h3 className="font-bold text-lg text-gray-900">Assistant AED</h3>
                  <p className="text-sm text-gray-600">En ligne • Répond en quelques secondes</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={resetChat}
                  className="p-2 hover:bg-gray-100 rounded-xl transition-colors text-gray-600 hover:text-gray-900"
                  title="Réinitialiser"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 hover:bg-gray-100 rounded-xl transition-colors text-gray-600 hover:text-gray-900"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in-up`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl p-4 ${
                    message.type === 'user'
                      ? 'bg-gradient-to-r from-primary-600 to-primary-500 text-white rounded-br-sm'
                      : 'bg-white text-gray-800 rounded-bl-sm shadow-md'
                  }`}
                >
                  <p className="text-sm leading-relaxed">{message.text}</p>
                  <span className={`text-xs mt-2 block ${message.type === 'user' ? 'text-white/70' : 'text-gray-400'}`}>
                    {message.timestamp.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            ))}

            {/* Quick Actions */}
            {showQuestions && messages.length > 1 && (
              <div className="space-y-3 animate-fade-in-up">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Actions rapides</p>
                <div className="grid grid-cols-2 gap-2">
                  {quickActions.map((action, index) => (
                    <button
                      key={index}
                      onClick={() => handleQuickAction(action.action)}
                      className="flex items-center gap-2 p-3 bg-white hover:bg-gray-50 rounded-xl text-left text-sm font-medium text-gray-700 transition-all duration-200 hover:scale-105 shadow-sm border border-gray-100"
                    >
                      <span className="text-xl">{action.icon}</span>
                      <span>{action.text}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* FAQ Questions */}
            {showQuestions && (
              <div className="space-y-3 animate-fade-in-up">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Questions fréquentes</p>
                <div className="space-y-2">
                  {faqData.slice(0, 4).map((faq, index) => (
                    <button
                      key={index}
                      onClick={() => handleQuestionClick(faq)}
                      className="w-full text-left p-3 bg-white hover:bg-primary-50 rounded-xl text-sm text-gray-700 transition-all duration-200 hover:scale-105 shadow-sm border border-gray-100 hover:border-primary-200"
                    >
                      {faq.question}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Footer */}
          <div className="p-4 bg-white border-t border-gray-100">
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                Propulsé par AED
              </span>
              <span>•</span>
              <button className="hover:text-primary-600 transition-colors">
                Politique de confidentialité
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ChatBot;
