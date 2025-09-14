import Image from 'next/image'
import { AboutHero } from '@/components/AboutHero'
import { ValuesSection } from '@/components/ValuesSection'

export default function AboutPage(): JSX.Element {
  return (
    <div className="min-h-screen">
      {/* Hero Section with Background Image */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/picturs/makeyousmilebrightwithusroom.jpg"
            alt="Nova Dental - Make your smile brighter with us"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-br from-wood-900/80 via-gold-600/40 to-wood-900/80"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-elegant font-bold text-white mb-6 leading-tight">
            Make Your Smile Brighter With Us
          </h1>
          <p className="text-xl sm:text-2xl text-gray-200 mb-8 font-light">
            Centre dentaire spécialisé en esthétique dentaire
          </p>
          <p className="text-lg sm:text-xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
            Nous nous engageons à transformer votre sourire avec des soins dentaires 
            de qualité supérieure dans un environnement moderne et confortable.
          </p>
        </div>
      </section>
      
      <AboutHero />
      <ValuesSection />
    </div>
  )
} 