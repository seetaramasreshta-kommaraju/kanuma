"use client";

import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";

const Instagram = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);

export function Footer() {
  return (
    <footer className="bg-[#2D231F] text-[#F5F0E6] py-16">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-6">
            <Link href="/" className="flex flex-col group">
              <span className="font-telugu text-4xl font-bold tracking-wider text-[#C19A6B]">
                కనుమ
              </span>
              <span className="font-heading text-2xl uppercase tracking-widest mt-1">
                Kanuma
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-[#EAD8C0]/80">
              South India&apos;s Culinary Heritage, Reimagined. Experience authentic flavors, timeless traditions, and elevated dining in Vijayawada&apos;s premier South Indian fine dining destination.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-xl text-[#C19A6B] mb-6 border-b border-[#C19A6B]/30 pb-2 inline-block">Explore</h4>
            <ul className="space-y-3">
              {["Home", "About", "Experience", "Menu", "Gallery", "Reviews"].map((item) => (
                <li key={item}>
                  <Link href={`#${item.toLowerCase()}`} className="text-sm hover:text-[#C19A6B] transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h4 className="font-heading text-xl text-[#C19A6B] mb-6 border-b border-[#C19A6B]/30 pb-2 inline-block">Visit Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-sm">
                <MapPin className="w-5 h-5 text-[#C19A6B] flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed text-[#EAD8C0]/90">
                  D.No.60-8-1, 5th Line,<br />
                  Kedareswarapeta,<br />
                  Siddhartha Nagar,<br />
                  Vijayawada, Andhra Pradesh 520010
                </span>
              </li>
              <li className="flex items-center space-x-3 text-sm">
                <Phone className="w-5 h-5 text-[#C19A6B] flex-shrink-0" />
                <span className="text-[#EAD8C0]/90">+91 94679 39999</span>
              </li>
              <li className="flex items-center space-x-3 text-sm">
                <Mail className="w-5 h-5 text-[#C19A6B] flex-shrink-0" />
                <span className="text-[#EAD8C0]/90">info@kanuma.in</span>
              </li>
            </ul>
          </div>

          {/* Hours & Social */}
          <div>
            <h4 className="font-heading text-xl text-[#C19A6B] mb-6 border-b border-[#C19A6B]/30 pb-2 inline-block">Hours & Social</h4>
            <div className="space-y-4 text-sm text-[#EAD8C0]/90">
              <p><strong>Lunch:</strong> 12:00 PM - 3:30 PM</p>
              <p><strong>Dinner:</strong> 7:00 PM - 11:00 PM</p>
              <p>Open 7 Days a week</p>
            </div>
            <div className="mt-8 flex space-x-4">
              <Link href="https://instagram.com/kanuma_finedine" target="_blank" rel="noopener noreferrer" className="p-2 border border-[#C19A6B]/50 rounded-full hover:bg-[#C19A6B] hover:text-[#2D231F] transition-all duration-300">
                <Instagram className="w-5 h-5" />
              </Link>
            </div>
            <div className="mt-6">
              <Link href="#reservations" className="inline-block px-6 py-3 bg-[#C19A6B] text-[#2D231F] font-medium hover:bg-[#F5F0E6] transition-colors">
                Reserve Your Table
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-[#EAD8C0]/10 flex flex-col md:flex-row items-center justify-between text-xs text-[#EAD8C0]/60">
          <p>&copy; {new Date().getFullYear()} Kanuma Fine Dine Restaurant. All rights reserved.</p>
          <div className="space-x-4 mt-4 md:mt-0">
            <Link href="/privacy" className="hover:text-[#C19A6B]">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-[#C19A6B]">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
