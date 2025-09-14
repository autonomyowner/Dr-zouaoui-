'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'

export const HeroSection = (): JSX.Element => {
  const [isLoaded, setIsLoaded] = useState<boolean>(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  const handleContactClick = (): void => {
    const phoneNumber = '0799657178'
    const message = 'Bonjour! Je suis intéressé(e) par vos services dentaires.'
    const whatsappUrl = `https://wa.me/213${phoneNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  const handleKeyDown = (event: React.KeyboardEvent): void => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      handleContactClick()
    }
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/picturs/nova.jpg"
          alt="Nova Dental - Centre dentaire spécialisé en esthétique dentaire"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-br from-wood-900/80 via-gold-600/40 to-wood-900/80"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div
          className={`transition-all duration-1000 ease-out ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Main Title */}
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-elegant font-bold text-white mb-6 leading-tight">
            Nova Dental
          </h1>

          {/* Subtitle */}
          <p className="text-xl sm:text-2xl lg:text-3xl text-gray-200 mb-8 font-light">
            Centre dentaire spécialisé en esthétique dentaire
          </p>

          {/* Description */}
          <p className="text-lg sm:text-xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
            Spécialisé en esthétique dentaire et en traitement ODF, soins dentaires, et prothèse. 
            Nous offrons des soins de qualité supérieure dans un environnement moderne et confortable 
            pour vous redonner le sourire parfait.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={handleContactClick}
              onKeyDown={handleKeyDown}
              className="bg-gold-600 hover:bg-gold-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-gold-300 focus:ring-opacity-50 shadow-lg hover:shadow-xl"
              aria-label="Contactez-nous sur WhatsApp"
              tabIndex={0}
            >
              📞 Prendre Rendez-vous
            </button>
            
            <Link
              href="/gallery"
              className="border-2 border-white text-white hover:bg-white hover:text-slate-900 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-white focus:ring-opacity-50"
            >
              🖼️ Voir Nos Travaux
            </Link>
          </div>

          {/* Location Info */}
          <div className="mt-12 text-gray-300">
            <p className="text-lg">
              📍 Frange maritime en face hôtel Santa Cruz
            </p>
            <p className="text-sm mt-2">
              ✨ Centre dentaire moderne - Soins de qualité
            </p>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  )
} 