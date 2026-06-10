import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { TrustBar } from "@/components/trust-bar"
import { OwnerSection } from "@/components/owner-section"
import { FeatureMatrix } from "@/components/feature-matrix"
import { Portfolio } from "@/components/portfolio"
import { Process } from "@/components/process"
import { EstimateWizard } from "@/components/estimate-wizard"
import { Testimonials } from "@/components/testimonials"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <TrustBar />
      <OwnerSection />
      <FeatureMatrix />
      <Portfolio />
      <Process />
      <EstimateWizard />
      <Testimonials />
      <Footer />
    </main>
  )
}
