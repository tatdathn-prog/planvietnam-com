"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import {
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { COMPARISON } from "@/data/homepage";
import FadeInSection from "@/components/homepage/FadeInSection";

export default function AIComparison() {
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const springX = useSpring(mouseX, { stiffness: 150, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 150, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  return (
    <section className="relative section-xl overflow-hidden bg-gradient-to-b from-[#f0ebe3]/50 via-[#faf7f2] to-[#f0ebe3]/50">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/4 left-[5%] w-72 h-72 bg-emerald-100/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-[5%] w-80 h-80 bg-blue-100/8 rounded-full blur-3xl" />
      </div>

      <div className="max-w-5xl mx-auto px-4 relative z-10">
        <FadeInSection>
          <div className="section-header">
            <span className="section-eyebrow">
              AI Advantage
            </span>
            <h2 className="section-title">
              Why PlanVietnam AI Is{" "}
              <span className="text-emerald">
                Different
              </span>
            </h2>
            <p className="section-subtitle">
              Real-time tour data, local expertise, instant booking — no other platform stacks up.
            </p>
          </div>
        </FadeInSection>

        <div className="grid md:grid-cols-3 gap-5 mb-10 items-stretch">
          {COMPARISON.map((item, idx) => {
            const isHighlight = idx === 2;

            return (
              <FadeInSection key={item.title} delay={idx * 0.12}>
                <div
                  className={`relative h-full rounded-2xl p-7 transition-all duration-500 ${
                    isHighlight
                      ? "bg-gradient-to-br from-emerald to-emerald-dark border-0 shadow-xl shadow-emerald-900/15 scale-[1.02] md:scale-105 text-white"
                      : "bg-white border border-gray-100 shadow-sm hover:shadow-md"
                  }`}
                  onMouseMove={isHighlight ? handleMouseMove : undefined}
                >
                  {isHighlight && (
                    <>
                      <motion.div
                        className="absolute -inset-[1px] rounded-2xl opacity-60 pointer-events-none"
                        style={{
                          background:
                            "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.1), transparent 70%)",
                        }}
                      />
                      <div className="absolute top-0 left-4 right-4 h-0.5 bg-gradient-to-r from-white/30 via-white to-white/30 rounded-full animate-pulse-glow" />
                    </>
                  )}

                  <div className="relative">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 ${
                        isHighlight
                          ? "bg-white/20 backdrop-blur-sm shadow-md"
                          : `${item.iconBg}`
                      } ${isHighlight ? "scale-110" : ""}`}
                    >
                      <item.icon
                        className={`h-5 w-5 ${
                          isHighlight ? "text-white" : item.iconColor
                        }`}
                      />
                    </div>

                    <div className="flex items-center gap-2 mb-2">
                      <h3
                        className={`font-bold ${
                          isHighlight ? "text-white" : "text-gray-800"
                        } text-sm`}
                      >
                        {item.title}
                      </h3>
                    </div>

                    <div className="relative inline-block mb-3">
                      <Badge
                        variant="outline"
                        className={`${isHighlight ? "bg-white/20 text-white border-white/30 animate-pulse-glow" : `${item.badgeBg} ${item.badgeColor} ${item.badgeBorder}`} text-[10px]`}
                      >
                        {item.badge}
                      </Badge>
                    </div>

                    <p className={`text-xs leading-relaxed mb-4 ${isHighlight ? "text-white/70" : "text-gray-500"}`}>
                      {item.desc}
                    </p>

                    <div className="space-y-2.5">
                      {item.features.map((f, fi) => (
                        <div
                          key={fi}
                          className="flex items-start gap-2"
                        >
                          {f.highlight ? (
                            <CheckCircle2 className={`h-3.5 w-3.5 shrink-0 mt-0.5 ${isHighlight ? "text-white" : "text-emerald"}`} />
                          ) : (
                            <div className={`w-1.5 h-1.5 rounded-full shrink-0 mt-1.5 ${isHighlight ? "bg-white/30" : "bg-gray-300"}`} />
                          )}
                          <span
                            className={`text-[12px] ${
                              f.highlight
                                ? isHighlight ? "text-white font-medium" : "text-gray-800 font-medium"
                                : isHighlight ? "text-white/50" : "text-gray-400"
                            }`}
                          >
                            {f.text}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </FadeInSection>
            );
          })}
        </div>

        <FadeInSection>
          <div className="text-center">
            <Link href="/plan/chat">
              <Button className="btn-magnetic rounded-full px-8 py-5 bg-emerald text-white hover:bg-emerald/90 group text-sm font-semibold shadow-lg shadow-emerald/15 hover:shadow-xl hover:shadow-emerald/25 transition-all duration-300">
                Try AI Concierge Free{" "}
                <ArrowRight className="btn-icon h-4 w-4 ml-2" />
              </Button>
            </Link>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}
