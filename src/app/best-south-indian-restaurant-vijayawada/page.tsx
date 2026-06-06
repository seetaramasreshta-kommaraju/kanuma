import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Best South Indian Restaurant in Vijayawada | Kanuma Fine Dine",
  description: "Discover the best South Indian restaurant in Vijayawada. Kanuma offers authentic Andhra cuisine, premium fine dining, and heritage-inspired ambiance.",
};

export default function BestSouthIndian() {
  return (
    <>
      <Navbar />
      <main className="pt-32 pb-24 bg-[#F5F0E6] min-h-screen">
        <div className="container mx-auto px-4 md:px-8 max-w-4xl">
          <h1 className="font-heading text-5xl md:text-6xl text-[#2D231F] mb-6">Best South Indian Restaurant in Vijayawada</h1>
          <div className="w-24 h-[2px] bg-[#C19A6B] mb-8" />
          
          <div className="relative w-full h-[400px] mb-12 rounded-sm overflow-hidden shadow-xl">
            <Image 
              src="https://images.unsplash.com/photo-1610192147363-d14d232537ce?q=80&w=2072"
              alt="Authentic South Indian Cuisine at Kanuma"
              fill
              className="object-cover"
            />
          </div>

          <article className="prose prose-lg max-w-none text-[#2D231F]/80">
            <p className="lead text-xl text-[#4A3628] font-medium mb-6">
              When searching for the <strong>best South Indian restaurant in Vijayawada</strong>, connoisseurs of authentic cuisine look for more than just a meal—they seek an experience. At Kanuma Fine Dine Restaurant, we bring the rich culinary heritage of Andhra Pradesh to life in a premium, heritage-inspired setting.
            </p>

            <h2 className="font-heading text-3xl text-[#2D231F] mt-10 mb-4">Authentic Andhra Flavours</h2>
            <p>
              Our kitchen is a testament to traditional cooking methods. Every recipe at Kanuma is crafted using generational secrets, ensuring that whether you are enjoying our famous Butta Biryani or the comforting Kobbari Palu Kattu, you are tasting the true essence of South India. We use only the finest ingredients, hand-ground spices, and traditional recipes to maintain the authenticity that makes us the best South Indian restaurant in Vijayawada.
            </p>

            <h2 className="font-heading text-3xl text-[#2D231F] mt-10 mb-4">A Premium Dining Experience</h2>
            <p>
              Located in the heart of Siddhartha Nagar, Kanuma offers a sanctuary of elegance. Our sandstone walls, rich wooden accents, and warm ambient lighting create an atmosphere that rivals the most luxurious dining destinations. It&apos;s the perfect place for family gatherings, romantic dinners, or celebrating special occasions.
            </p>

            <div className="bg-[#EAD8C0] p-8 border border-[#C19A6B]/20 my-12 text-center">
              <h3 className="font-heading text-2xl text-[#4A3628] mb-4">Experience the Magic of Kanuma</h3>
              <p className="mb-6">Join us for a culinary journey that celebrates the spirit of South India.</p>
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
