import { Header } from '@/components/header'
import { HeroSection } from '@/components/hero-section'
import { TrendingSection } from '@/components/trending-section'
import { FeaturesSection } from '@/components/features-section'
import { FAQSection } from '@/components/faq-section'
import { EmailCTA } from '@/components/email-cta'
import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <TrendingSection />
      <FeaturesSection />
      <FAQSection />
      <EmailCTA />
      <Footer />
    </main>
  )
}
