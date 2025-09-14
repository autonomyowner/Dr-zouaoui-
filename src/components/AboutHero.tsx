import Image from 'next/image'

export const AboutHero = (): JSX.Element => {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div>
              <h1 className="text-4xl sm:text-5xl font-elegant font-bold text-wood-900 mb-6">
                À Propos de Nova Dental
              </h1>
              <p className="text-xl text-wood-700 leading-relaxed">
                Centre dentaire spécialisé en esthétique dentaire et en traitement ODF, 
                soins dentaires, et prothèse.
              </p>
            </div>

            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-elegant font-semibold text-gold-600 mb-4">
                  Notre Histoire
                </h2>
                <p className="text-wood-700 leading-relaxed">
                  Nova Dental est un centre dentaire moderne situé à Oran, spécialisé dans 
                  l&apos;esthétique dentaire et les traitements ODF. Depuis notre ouverture, 
                  nous nous engageons à offrir des soins dentaires de qualité supérieure 
                  dans un environnement confortable et professionnel.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-elegant font-semibold text-gold-600 mb-4">
                  Notre Mission
                </h2>
                <p className="text-wood-700 leading-relaxed">
                  Notre mission est de redonner confiance et beauté à nos patients à travers 
                  des soins dentaires de qualité. Nous croyons que chaque sourire mérite 
                  d&apos;être parfait, et nous mettons tout notre savoir-faire pour créer 
                  des transformations exceptionnelles.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-elegant font-semibold text-gold-600 mb-4">
                  Notre Approche
                </h2>
                <p className="text-wood-700 leading-relaxed">
                  Nous travaillons en étroite collaboration avec nos patients pour comprendre 
                  leurs besoins et leurs attentes. Chaque traitement est personnalisé et 
                  mérite une attention particulière pour garantir des résultats durables 
                  et esthétiques.
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center">
                <div className="text-3xl font-elegant font-bold text-gold-600 mb-2">
                  500+
                </div>
                <div className="text-wood-700 text-sm">
                  Patients Satisfaits
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-elegant font-bold text-gold-600 mb-2">
                  10+
                </div>
                <div className="text-wood-700 text-sm">
                  Années d&apos;Expérience
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-elegant font-bold text-gold-600 mb-2">
                  100%
                </div>
                <div className="text-wood-700 text-sm">
                  Qualité Garantie
                </div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-xl shadow-2xl">
              <div className="relative aspect-square">
                <Image
                  src="/picturs/team.jpg"
                  alt="Équipe Nova Dental"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-wood-900/40 to-transparent"></div>
              </div>
            </div>
            
            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-6 bg-wood-800/90 backdrop-blur-sm rounded-lg p-6 shadow-xl border border-wood-700/50">
              <div className="flex items-center space-x-4">
                <div className="text-3xl">💫</div>
                <div>
                  <div className="font-semibold text-white">
                    Soins Premium
                  </div>
                  <div className="text-sm text-gray-300">
                    Technologie moderne
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
} 