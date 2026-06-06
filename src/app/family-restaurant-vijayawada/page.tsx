import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Premium Family Restaurant in Vijayawada | Kanuma Fine Dine",
  description: "Looking for the perfect family restaurant in Vijayawada? Kanuma offers a warm, welcoming ambiance with an extensive menu of authentic South Indian delicacies.",
};

export default function FamilyRestaurant() {
  return (
    <>
      <Navbar />
      <main className="pt-32 pb-24 bg-[#F5F0E6] min-h-screen">
        <div className="container mx-auto px-4 md:px-8 max-w-4xl">
          <h1 className="font-heading text-5xl md:text-6xl text-[#2D231F] mb-6">Family Restaurant in Vijayawada</h1>
          <div className="w-24 h-[2px] bg-[#C19A6B] mb-8" />
          
          <div className="relative w-full h-[400px] mb-12 rounded-sm overflow-hidden shadow-xl">
            <Image 
              src="https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=2070"
              alt="Family Dining at Kanuma"
              fill
              className="object-cover"
            />
          </div>

          <article className="prose prose-lg max-w-none text-[#2D231F]/80">
            <p className="lead text-xl text-[#4A3628] font-medium mb-6">
              Dining is more than just eating; it&apos;s about sharing moments, celebrating milestones, and enjoying the company of loved ones. Kanuma Fine Dine stands out as the premium <strong>family restaurant in Vijayawada</strong>, offering an environment where every generation feels at home.
            </p>

            <h2 className="font-heading text-3xl text-[#2D231F] mt-10 mb-4">A Menu for Everyone</h2>
            <p>
              Our expansive menu is thoughtfully curated to cater to all palates. From our legendary Butta Biryani and spicy Andhra curries for the adventurous adults, to milder, comforting vegetarian delicacies that children love, Kanuma ensures that every family member finds their favorite dish. We celebrate the diversity of South Indian cuisine under one roof.
            </p>

            <h2 className="font-heading text-3xl text-[#2D231F] mt-10 mb-4">Spacious and Welcoming</h2>
            <p>
              We understand that family dining requires comfort and space. Our heritage-inspired interiors provide ample room for large family gatherings, complete with traditional hospitality that ensures everyone feels pampered. Whether it&apos;s a birthday, an anniversary, or a simple Sunday lunch, Kanuma provides the perfect backdrop.
            </p>

            <div className="bg-[#EAD8C0] p-8 border border-[#C19A6B]/20 my-12 text-center">
              <h3 className="font-heading text-2xl text-[#4A3628] mb-4">Host Your Next Family Gathering</h3>
              <p className="mb-6">Create unforgettable memories with your loved ones at Kanuma.</p>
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
