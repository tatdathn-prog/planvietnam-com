"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sparkles, ArrowRight } from "lucide-react";
import FadeInSection from "@/components/homepage/FadeInSection";

export default function CTA() {
  return (
    <section className="relative section-xl text-white text-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-600 via-emerald-700 to-teal-800" />
      <div className="absolute inset-0 bg-gradient-to-tr from-emerald-800/0 via-emerald-500/10 to-teal-600/20" />

      {/* Top wave */}
      <div className="absolute top-0 left-0 right-0 h-8 overflow-hidden pointer-events-none">
        <svg
          className="w-[200%] h-full"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          fill="rgba(255,255,255,0.06)"
        >
          <path d="M0,0 C300,100 500,-50 1200,40 L1200,0 L0,0 Z" />
        </svg>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0 h-8 overflow-hidden pointer-events-none">
        <svg
          className="w-[200%] h-full"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          fill="rgba(255,255,255,0.06)"
          style={{ animationDirection: "reverse" }}
        >
          <path d="M0,120 C300,20 500,130 1200,80 L1200,120 L0,120 Z" />
        </svg>
      </div>

      {/* Decorative floating elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[15%] left-[10%] w-3 h-3 rounded-full bg-white/10 animate-float-slow" />
        <div className="absolute top-[25%] right-[12%] w-2 h-2 rounded-full bg-white/8 animate-float-slower" />
        <div className="absolute bottom-[30%] left-[15%] w-4 h-4 rounded-full bg-white/6 animate-float-slow" style={{ animationDelay: "0.5s" }} />
        <div className="absolute bottom-[20%] right-[20%] w-2 h-2 rounded-full bg-white/10 animate-float-slower" style={{ animationDelay: "1s" }} />
        <div className="absolute top-[45%] left-[50%] w-1.5 h-1.5 rounded-full bg-white/12 animate-float-slow" style={{ animationDelay: "0.3s" }} />
        <div className="absolute top-[70%] left-[85%] w-1 h-1 rounded-full bg-white/15 animate-float-slower" style={{ animationDelay: "0.7s" }} />
        <div className="absolute top-[10%] right-[20%] w-40 h-40 rounded-full border border-white/5 animate-float-slow" style={{ animationDuration: "10s" }} />
        <div className="absolute bottom-[15%] left-[5%] w-24 h-24 rounded-full border border-white/5 animate-float-slower" style={{ animationDuration: "12s" }} />
      </div>

      <div className="max-w-3xl mx-auto px-4 relative z-10">
        <FadeInSection>
          <span className="eyebrow inline-block text-white/60 mb-4">
            Begin Your Journey
          </span>
        </FadeInSection>
        <FadeInSection delay={0.1}>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-7xl font-bold mb-5 leading-tight">
            Ready to discover Vietnam?
          </h2>
        </FadeInSection>
        <FadeInSection delay={0.2}>
          <p className="text-white/70 text-base md:text-lg max-w-md mx-auto mb-2 leading-relaxed">
            Your AI-powered adventure starts here. Free, no sign-up.
          </p>
          <p className="text-white/40 text-xs max-w-xs mx-auto mb-8 leading-relaxed">
            Personalized itineraries in seconds — built by AI, perfected by 15+ years of local expertise. Zero commitment, full trip ready.
          </p>
        </FadeInSection>
        <FadeInSection delay={0.3}>
          <Link href="/plan/chat">
            <Button
              size="lg"
              className="rounded-full px-10 py-6 text-base font-semibold bg-white text-emerald hover:bg-white/90 group shadow-lg hover:shadow-xl transition-all duration-300 cta-glow"
            >
              <Sparkles className="h-5 w-5 mr-2" /> Plan with AI{" "}
              <ArrowRight className="h-5 w-5 ml-1" />
            </Button>
          </Link>
        </FadeInSection>
      </div>
    </section>
  );
}
