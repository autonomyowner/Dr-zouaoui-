import Image from 'next/image'
import Link from 'next/link'
import { HeroSection } from '@/components/HeroSection'
import { TeamSection } from '@/components/TeamSection'
import { CTASection } from '@/components/CTASection'

export default function HomePage(): JSX.Element {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <TeamSection />
      <CTASection />
    </div>
  )
} 