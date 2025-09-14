'use client'

export const CTASection = (): JSX.Element => {
  const handleWhatsAppClick = (): void => {
    const phoneNumber = '0799657178'
    const message = 'Bonjour! Je souhaite prendre rendez-vous pour une consultation dentaire.'
    const whatsappUrl = `https://wa.me/213${phoneNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  const handlePhoneClick = (): void => {
    window.open('tel:+213799657178', '_self')
  }

  const handleKeyDown = (event: React.KeyboardEvent): void => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      handleWhatsAppClick()
    }
  }

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-wood-900 via-gold-600/30 to-wood-900">
      <div className="max-w-4xl mx-auto text-center">
        {/* Main CTA */}
        <div className="mb-12">
          <h2 className="text-4xl sm:text-5xl font-elegant font-bold text-white mb-6">
            Prêt à Avoir le Sourire de Vos Rêves ?
          </h2>
          <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Contactez-nous dès maintenant pour prendre rendez-vous et découvrir 
            comment nous pouvons transformer votre sourire.
          </p>
          
          <button
            onClick={handleWhatsAppClick}
            onKeyDown={handleKeyDown}
            className="bg-gold-600 hover:bg-gold-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-gold-300 focus:ring-opacity-50 shadow-lg hover:shadow-xl"
            aria-label="Contactez-nous sur WhatsApp"
            tabIndex={0}
          >
            📞 Prendre Rendez-vous
          </button>
        </div>

        {/* Contact Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-wood-800/50 backdrop-blur-sm rounded-lg p-6 border border-wood-700/50">
            <div className="text-3xl mb-4">📱</div>
            <h3 className="text-xl font-semibold text-white mb-2">WhatsApp</h3>
            <p className="text-gray-300 mb-4">Contact rapide et direct</p>
            <button
              onClick={handleWhatsAppClick}
              className="text-gold-400 hover:text-gold-300 font-medium transition-colors duration-200"
            >
              0799 65 71 78
            </button>
          </div>

          <div className="bg-wood-800/50 backdrop-blur-sm rounded-lg p-6 border border-wood-700/50">
            <div className="text-3xl mb-4">📞</div>
            <h3 className="text-xl font-semibold text-white mb-2">Téléphone</h3>
            <p className="text-gray-300 mb-4">Appel direct</p>
            <button
              onClick={handlePhoneClick}
              className="text-gold-400 hover:text-gold-300 font-medium transition-colors duration-200"
            >
              0799 65 71 78
            </button>
          </div>

          <div className="bg-wood-800/50 backdrop-blur-sm rounded-lg p-6 border border-wood-700/50">
            <div className="text-3xl mb-4">📍</div>
            <h3 className="text-xl font-semibold text-white mb-2">Localisation</h3>
            <p className="text-gray-300 mb-4">Zone de service</p>
            <p className="text-gold-400 font-medium">
              Frange maritime en face hôtel Santa Cruz
            </p>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-12 text-gray-400 text-sm">
          <p>✨ Centre dentaire moderne - Soins de qualité</p>
          <p className="mt-2">📅 Rendez-vous sur demande</p>
        </div>
      </div>
    </section>
  )
} 