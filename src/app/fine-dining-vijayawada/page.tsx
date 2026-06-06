import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Premium Fine Dining in Vijayawada | Kanuma Fine Dine",
  description: "Experience unparalleled fine dining in Vijayawada at Kanuma. Offering luxury ambiance, traditional hospitality, and an exquisite South Indian menu.",
};

export default function FineDining() {
  return (
    <>
      <Navbar />
      <main className="pt-32 pb-24 bg-[#EAD8C0] min-h-screen">
        <div className="container mx-auto px-4 md:px-8 max-w-4xl">
          <h1 className="font-heading text-5xl md:text-6xl text-[#2D231F] mb-6">Fine Dining in Vijayawada</h1>
          <div className="w-24 h-[2px] bg-[#C19A6B] mb-8" />
          
          <div className="relative w-full h-[400px] mb-12 rounded-sm overflow-hidden shadow-xl">
            <Image 
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070"
              alt="Fine Dining Ambiance at Kanuma"
              fill
              className="object-cover"
            />
          </div>

          <article className="prose prose-lg max-w-none text-[#2D231F]/80">
            <p className="lead text-xl text-[#4A3628] font-medium mb-6">
              Elevate your culinary expectations at Kanuma, the premier destination for <strong>fine dining in Vijayawada</strong>. We seamlessly blend luxury, heritage, and gastronomy to create unforgettable evenings for our guests.
            </p>

            <h2 className="font-heading text-3xl text-[#2D231F] mt-10 mb-4">Luxury Meets Tradition</h2>
            <p>
              True fine dining goes beyond exceptional food; it is about the complete experience. From the moment you step through our grand wooden doors, you are enveloped in an atmosphere of refined elegance. Our interiors, inspired by timeless South Indian architecture, feature warm sandstone textures and subtle golden accents that set the stage for an extraordinary meal.
            </p>

            <h2 className="font-heading text-3xl text-[#2D231F] mt-10 mb-4">Impeccable Hospitality</h2>
            <p>
              At Kanuma, our service is intuitive and respectful, rooted in the deep traditions of Indian hospitality. Whether you are hosting a business dinner or enjoying a quiet romantic evening, our staff ensures that every detail is attended to, making us the top choice for fine dining in Vijayawada.
            </p>

            <div className="bg-[#F5F0E6] p-8 border border-[#C19A6B]/20 my-12 text-center">
              <h3 className="font-heading text-2xl text-[#4A3628] mb-4">Plan Your Perfect Evening</h3>
              <p className="mb-6">Discover the ultimate fine dining experience.</p>
              <Link href="/#reservations" className="px-8 py-3 bg-[#4A3628] text-[#F5F0E6] font-medium hover:bg-[#C19A6B] transition-colors inline-block">
                Reserve Your Table
              </Link>
            </div>
          </article>
        </div>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
