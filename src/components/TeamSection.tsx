import Image from 'next/image'

type TeamMember = {
  name: string
  role: string
  description: string
  image: string
  experience: string
}

const teamMembers: TeamMember[] = [
  {
    name: 'Dr. Zouaoui',
    role: 'Directeur & Chirurgien Dentiste',
    description: 'Spécialisé en esthétique dentaire et traitement ODF, Dr. Zouaoui apporte plus de 10 ans d\'expérience dans les soins dentaires de qualité.',
    image: '/picturs/team.jpg',
    experience: '10+ ans d&apos;expérience'
  }
]

export const TeamSection = (): JSX.Element => {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-elegant font-bold text-wood-900 mb-6">
            Notre Équipe
          </h2>
          <p className="text-xl text-wood-700 max-w-3xl mx-auto">
            Une équipe de professionnels qualifiés dédiés à vous offrir 
            les meilleurs soins dentaires dans un environnement moderne et confortable.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="bg-cream-50/90 backdrop-blur-sm rounded-xl overflow-hidden border border-wood-200 hover:border-gold-500 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              {/* Image */}
              <div className="relative h-64">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-wood-900/60 to-transparent"></div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-2xl font-elegant font-semibold text-wood-900 mb-2">
                  {member.name}
                </h3>
                <div className="text-gold-600 font-medium mb-3">
                  {member.role}
                </div>
                <p className="text-wood-700 leading-relaxed mb-4">
                  {member.description}
                </p>
                <div className="text-sm text-wood-600">
                  {member.experience}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Team Values */}
        <div className="mt-20 text-center">
          <div className="bg-cream-50/90 backdrop-blur-sm rounded-xl p-12 border border-wood-200 shadow-lg">
            <h3 className="text-3xl font-elegant font-bold text-wood-900 mb-8">
              Notre Mission
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-4xl mb-4">🎨</div>
                <h4 className="text-xl font-semibold text-wood-900 mb-3">
                  Excellence
                </h4>
                <p className="text-wood-700">
                  Nous nous engageons à fournir des soins dentaires de la plus haute qualité 
                  en utilisant les dernières technologies et techniques modernes.
                </p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-4">🤝</div>
                <h4 className="text-xl font-semibold text-wood-900 mb-3">
                  Confort
                </h4>
                <p className="text-wood-700">
                  Votre confort et votre bien-être sont notre priorité. Nous créons un environnement 
                  apaisant et moderne pour une expérience dentaire agréable.
                </p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-4">💫</div>
                <h4 className="text-xl font-semibold text-wood-900 mb-3">
                  Innovation
                </h4>
                <p className="text-wood-700">
                  Nous restons à la pointe de l&apos;innovation dentaire pour offrir 
                  les traitements les plus avancés et efficaces.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
} 