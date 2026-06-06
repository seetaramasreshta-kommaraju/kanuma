import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";

import { Hero } from "@/components/sections/Hero";
import { WhyKanuma } from "@/components/sections/WhyKanuma";
import { CulturalStorytelling } from "@/components/sections/CulturalStorytelling";
import { About } from "@/components/sections/About";
import { SignatureExperience } from "@/components/sections/SignatureExperience";
import { SignatureDishes } from "@/components/sections/SignatureDishes";
import { Menu } from "@/components/sections/Menu";
import { Gallery } from "@/components/sections/Gallery";
import { Reviews } from "@/components/sections/Reviews";
import { Reservation } from "@/components/sections/Reservation";
import { Instagram } from "@/components/sections/Instagram";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <WhyKanuma />
        <CulturalStorytelling />
        <About />
        <SignatureExperience />
        <SignatureDishes />
        <Menu />
        <Gallery />
        <Reviews />
        <Reservation />
        <Instagram />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />

      {/* Structured Data (Schema.org) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Restaurant",
            "name": "Kanuma Fine Dine Restaurant",
            "image": [
              "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070",
              "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1974"
            ],
            "starRating": {
              "@type": "Rating",
              "ratingValue": "4.3",
              "ratingCount": "950"
            },
            "priceRange": "₹400 - ₹1600",
            "servesCuisine": "South Indian, Andhra Cuisine",
            "telephone": "+919467939999",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "D.No.60-8-1, 5th Line, Kedareswarapeta, Siddhartha Nagar",
              "addressLocality": "Vijayawada",
              "addressRegion": "Andhra Pradesh",
              "postalCode": "520010",
              "addressCountry": "IN"
            },
            "menu": "https://kanuma.in/#menu",
            "url": "https://kanuma.in",
            "acceptsReservations": "True"
          })
        }}
      />
    </>
  );
}
