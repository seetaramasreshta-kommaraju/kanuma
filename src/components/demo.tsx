"use client";

import React from "react";
import Hero from "@/components/ui/animated-shader-hero";
import { Sparkles, Brain, Code2, Rocket } from "lucide-react";

const HeroDemo: React.FC = () => {
  const handlePrimaryClick = () => {
    window.open("https://github.com/seetaramasreshta-kommaraju", "_blank");
  };

  const handleSecondaryClick = () => {
    window.open("https://www.linkedin.com/in/seeta-rama-sreshta-kommaraju", "_blank");
  };

  return (
    <div className="w-full h-full min-h-screen">
      <Hero
        trustBadge={{
          text: "B.Tech CSE | AI Engineer | Vibe Coder",
          icons: [
            <Sparkles key="sparkles" className="w-4 h-4" />,
            <Brain key="brain" className="w-4 h-4" />,
            <Code2 key="code" className="w-4 h-4" />,
          ]
        }}
        headline={{
          line1: "Sreshta",
          line2: "Kommaraju"
        }}
        subtitle="Passionate about working with Artificial Intelligence models through prompt engineering. Building smart applications using Python and AI tools to boldly go where no one has gone before."
        buttons={{
          primary: {
            text: "View GitHub",
            onClick: handlePrimaryClick
          },
          secondary: {
            text: "Connect on LinkedIn",
            onClick: handleSecondaryClick
          }
        }}
      />
      
      {/* Additional content below hero */}
      <div className="bg-black py-16 px-8 border-t border-white/10 text-white/80 text-center">
        <div className="max-w-4xl mx-auto space-y-4">
          <p className="text-lg">
            📍 Vijayawada, Andhra Pradesh, India
          </p>
          <div className="flex justify-center gap-6 mt-6">
            <a href="https://leetcode.com/u/K-Seeta-Rama-Sreshta/" target="_blank" rel="noreferrer" className="text-orange-400 hover:text-orange-300 transition-colors">LeetCode</a>
            <a href="https://www.geeksforgeeks.org/profile/kseetaramasreshta" target="_blank" rel="noreferrer" className="text-yellow-400 hover:text-yellow-300 transition-colors">GeeksforGeeks</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroDemo;
