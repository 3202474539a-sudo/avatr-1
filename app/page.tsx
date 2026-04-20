"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { HeroCarousel } from "@/components/hero-carousel"
import { ModelSelector } from "@/components/model-selector"
import { TechnologySection } from "@/components/technology-section"
import { Footer } from "@/components/footer"
import { ContactModal } from "@/components/contact-modal"

export default function Home() {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false)

  const openContactModal = () => setIsContactModalOpen(true)
  const closeContactModal = () => setIsContactModalOpen(false)

  return (
    <main className="min-h-screen bg-white">
      {/* Navigation */}
      <Navigation onContactClick={openContactModal} />

      {/* Hero Carousel */}
      <HeroCarousel />

      {/* Model Selector */}
      <ModelSelector />

      {/* Technology Section */}
      <TechnologySection onLearnMore={openContactModal} />

      {/* Footer */}
      <Footer />

      {/* Contact Modal */}
      <ContactModal isOpen={isContactModalOpen} onClose={closeContactModal} />
    </main>
  )
}
