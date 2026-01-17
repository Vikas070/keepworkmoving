import { HeroSection } from "@/components/hero-section"
import { ProblemSection } from "@/components/problem-section"
import { AudienceSection } from "@/components/audience-section"
import { SolutionSection } from "@/components/solution-section"
import { TrustSection } from "@/components/trust-section"
import { CTASection } from "@/components/cta-section"
import { FAQSection } from "@/components/faq-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <HeroSection />
      <ProblemSection />
      <AudienceSection />
      <SolutionSection />
      <TrustSection />
      <CTASection />
      <FAQSection />
      <Footer />
    </main>
  )
}
