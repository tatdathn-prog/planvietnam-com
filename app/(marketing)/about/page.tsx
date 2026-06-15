import { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sparkles, Users, Shield, Globe } from "lucide-react";

export const metadata: Metadata = {
  title: "About PlanVietnam · AI-Powered Vietnam Travel",
  description: "We combine 15+ years of local expertise with cutting-edge AI to create the smartest travel planning platform in Vietnam.",
};

export default function AboutPage() {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-5xl mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16">
          <span className="eyebrow inline-block mb-4 text-clay">Our Story</span>
          <h1 className="font-heading text-4xl md:text-6xl font-bold text-espresso mb-4">
            About PlanVietnam
          </h1>
          <p className="text-espresso/40 text-lg max-w-xl mx-auto">
            We believe planning a trip to Vietnam should be as exciting as the journey itself.
          </p>
        </div>

        <div className="space-y-6 text-espresso/60 leading-relaxed max-w-2xl mx-auto mb-16">
          <p>
            Born from a simple idea — that every traveler deserves a perfectly planned Vietnam experience without hours of research. PlanVietnam combines 15+ years of local expertise with the intelligence of modern AI.
          </p>
          <p>
            Our AI concierge understands Vietnam deeply — from the best pho spots in Hanoi's Old Quarter to hidden waterfalls in the Central Highlands. It crafts personalized itineraries in seconds, not days.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto mb-16">
          {[
            { icon: Sparkles, title: "AI-Powered", desc: "Personalized itineraries in seconds" },
            { icon: Users, title: "Local Experts", desc: "15+ years in Vietnam travel" },
            { icon: Shield, title: "Trusted", desc: "Secure booking, best price guarantee" },
          ].map((item) => (
            <div key={item.title} className="glass-card rounded-2xl p-6 text-center">
              <item.icon className="h-8 w-8 text-clay mx-auto mb-3" />
              <h3 className="font-heading font-bold text-espresso mb-1">{item.title}</h3>
              <p className="text-xs text-espresso/40">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link href="/plan/chat">
            <Button size="lg" className="btn-magnetic rounded-full px-8 py-6 bg-espresso text-cream hover:bg-espresso/90 group">
              <Sparkles className="h-4 w-4 mr-2" /> Plan Your Trip
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
