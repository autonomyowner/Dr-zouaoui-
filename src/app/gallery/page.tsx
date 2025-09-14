import { GalleryGrid } from '@/components/GalleryGrid'

export default function GalleryPage(): JSX.Element {
  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-elegant font-bold text-wood-900 mb-6">
            Nos Travaux
          </h1>
          <p className="text-xl text-wood-700 max-w-3xl mx-auto">
            Découvrez nos réalisations en esthétique dentaire et traitement ODF. 
            Chaque sourire est unique et nous mettons tout notre savoir-faire 
            pour créer des transformations exceptionnelles.
          </p>
        </div>

        {/* Gallery Grid */}
        <GalleryGrid />
      </div>
    </div>
  )
} 