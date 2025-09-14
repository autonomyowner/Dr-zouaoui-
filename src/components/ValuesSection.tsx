export const ValuesSection = (): JSX.Element => {
  const values = [
    {
      icon: '💎',
      title: 'Excellence',
      description: 'Nous visons l\'excellence dans chaque traitement, de la consultation au suivi post-opératoire.'
    },
    {
      icon: '🔬',
      title: 'Innovation',
      description: 'Nous utilisons les dernières technologies et techniques pour des soins dentaires modernes.'
    },
    {
      icon: '🤝',
      title: 'Confiance',
      description: 'Nous construisons des relations durables basées sur la confiance et la transparence.'
    },
    {
      icon: '⏰',
      title: 'Ponctualité',
      description: 'Nous respectons vos rendez-vous et nous engageons à être ponctuels pour tous vos soins.'
    },
    {
      icon: '💝',
      title: 'Personnalisation',
      description: 'Chaque traitement est unique et mérite une approche personnalisée selon vos besoins.'
    },
    {
      icon: '🌟',
      title: 'Passion',
      description: 'Notre passion pour la dentisterie nous pousse à créer des sourires extraordinaires.'
    }
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-wood-900 via-gold-600/20 to-wood-900">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-elegant font-bold text-white mb-6">
            Nos Valeurs
          </h2>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">
            Ces valeurs guident chacune de nos actions et nous permettent de créer 
            des expériences exceptionnelles pour nos patients.
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <div
              key={index}
              className="bg-wood-800/50 backdrop-blur-sm rounded-xl p-8 border border-wood-700/50 hover:border-gold-500/50 transition-all duration-300 transform hover:scale-105"
            >
              <div className="text-4xl mb-4">{value.icon}</div>
              <h3 className="text-2xl font-elegant font-semibold text-white mb-4">
                {value.title}
              </h3>
              <p className="text-gray-300 leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>

        {/* Commitment Section */}
        <div className="mt-20 text-center">
          <div className="bg-wood-800/50 backdrop-blur-sm rounded-xl p-12 border border-wood-700/50">
            <h3 className="text-3xl font-elegant font-bold text-white mb-6">
              Notre Engagement
            </h3>
            <p className="text-xl text-gray-200 max-w-4xl mx-auto leading-relaxed">
              Nous nous engageons à créer des expériences uniques et mémorables pour chaque patient. 
              Notre équipe dévouée travaille avec passion pour transformer vos sourires, 
              en respectant vos besoins, votre confort et votre bien-être.
            </p>
            
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-2xl font-elegant font-bold text-gold-400 mb-2">
                  Qualité
                </div>
                <p className="text-gray-200 text-sm">
                  Matériaux de première qualité
                </p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-elegant font-bold text-gold-400 mb-2">
                  Service
                </div>
                <p className="text-gray-200 text-sm">
                  Accompagnement personnalisé
                </p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-elegant font-bold text-gold-400 mb-2">
                  Satisfaction
                </div>
                <p className="text-gray-200 text-sm">
                  Patients 100% satisfaits
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
} 