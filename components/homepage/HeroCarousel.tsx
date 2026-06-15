"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Sparkles,
  ArrowRight,
  Shield,
  Clock,
  CheckCircle2,
} from "lucide-react";
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { HERO_SLIDES } from "@/data/homepage";
import { AiTripPlanner } from "@/components/layout/AiTripPlanner";

export default function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slideInterval = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    slideInterval.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => {
      if (slideInterval.current) clearInterval(slideInterval.current);
    };
  }, []);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    if (slideInterval.current) {
      clearInterval(slideInterval.current);
      slideInterval.current = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
      }, 5500);
    }
  };

  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0.3]);
  const heroContentY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);

  return (
    <>
      <AiTripPlanner />
      <section ref={heroRef} className="relative min-h-[90vh] overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            className="absolute inset-0 z-0"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <Image
              src={HERO_SLIDES[currentSlide].image}
              alt={`Vietnam travel — slide ${currentSlide + 1}`}
              fill
              priority
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/50 to-black/80" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/20" />
          </motion.div>
        </AnimatePresence>

        <div
          className="absolute inset-0 z-[1] opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />

        <div className="absolute inset-0 z-[1] pointer-events-none overflow-hidden">
          <div className="absolute top-[20%] right-[10%] w-32 h-32 rounded-full border border-white/10 animate-float-slow" />
          <div className="absolute bottom-[30%] left-[8%] w-20 h-20 rounded-full border border-white/8 animate-float-slower" />
          <div className="absolute top-[40%] left-[15%] w-1 h-1 rounded-full bg-white/20 animate-float-slow" />
          <div className="absolute top-[60%] right-[25%] w-1.5 h-1.5 rounded-full bg-white/15 animate-float-slower" />
          <div className="absolute bottom-[20%] right-[35%] w-1 h-1 rounded-full bg-white/10 animate-float-slow" />
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-32 z-20 bg-gradient-to-t from-[#faf7f2] to-transparent pointer-events-none" />

        <motion.div
          className="relative z-10 h-full flex items-center"
          style={{ y: heroContentY, opacity: heroOpacity }}
        >
          <div className="max-w-5xl mx-auto px-4 w-full pt-24 pb-20">
            <div className="max-w-2xl">
              <motion.div
                key={`eyebrow-${currentSlide}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 backdrop-blur-md px-5 py-2 text-sm text-white/90 mb-8">
                  <Sparkles className="h-4 w-4 text-emerald-300" />
                  {HERO_SLIDES[currentSlide].eyebrow}
                </span>
              </motion.div>

              <motion.h1
                key={`h1-${currentSlide}`}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="font-heading text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-bold text-white leading-[1.0] tracking-tight mb-6"
              >
                {HERO_SLIDES[currentSlide].heading}
              </motion.h1>

              <motion.p
                key={`sub-${currentSlide}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.35 }}
                className="text-lg md:text-xl lg:text-2xl text-white/60 max-w-2xl mb-10 leading-relaxed"
              >
                {HERO_SLIDES[currentSlide].subtitle}
              </motion.p>

              <motion.div
                key={`cta-${currentSlide}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.5 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Link href="/destinations">
                  <Button
                    size="lg"
                    className="rounded-full px-8 py-6 text-base font-semibold bg-white text-gray-900 hover:bg-white/90 hover:shadow-xl hover:shadow-white/10 group"
                  >
                    Explore Destinations{" "}
                    <ArrowRight className="h-5 w-5 ml-2" />
                  </Button>
                </Link>
                <Link href="/plan/chat">
                  <Button
                    size="lg"
                    variant="outline"
                    className="rounded-full px-8 py-6 text-base font-semibold border-white/30 text-white hover:bg-white/10 hover:border-white/50 transition-all duration-300 backdrop-blur-sm"
                  >
                    <Sparkles className="h-5 w-5 mr-2" /> Ask AI Concierge
                  </Button>
                </Link>
              </motion.div>

              <motion.div
                key={`trust-${currentSlide}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.7 }}
                className="flex items-center gap-5 mt-10 text-white/40 text-sm"
              >
                <span className="flex items-center gap-1.5">
                  <Shield className="h-4 w-4" /> No sign-up needed
                </span>
                <span className="w-px h-4 bg-white/20" />
                <span className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4" /> Instant itineraries
                </span>
                <span className="w-px h-4 bg-white/20" />
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4" /> Local expertise
                </span>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Slide indicators */}
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {HERO_SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => goToSlide(idx)}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                idx === currentSlide
                  ? "w-8 bg-white"
                  : "w-2 bg-white/40 hover:bg-white/60"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </section>
    </>
  );
}
