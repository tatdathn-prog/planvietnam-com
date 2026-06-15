"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MessageCircle, Send, MapPin } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-5xl mx-auto px-4 max-w-2xl">
        <div className="text-center mb-16">
          <span className="eyebrow inline-block mb-4 text-clay">Get in Touch</span>
          <h1 className="font-heading text-4xl md:text-6xl font-bold text-espresso mb-3">
            Contact Us
          </h1>
          <p className="text-espresso/40">We'd love to hear from you.</p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 mb-12">
          <div className="glass-card rounded-2xl p-5 text-center">
            <MessageCircle className="h-6 w-6 text-clay mx-auto mb-2" />
            <p className="font-heading font-bold text-espresso text-sm">Chat with AI</p>
            <p className="text-xs text-espresso/30">Instant answers 24/7</p>
          </div>
          <div className="glass-card rounded-2xl p-5 text-center">
            <Mail className="h-6 w-6 text-sage mx-auto mb-2" />
            <p className="font-heading font-bold text-espresso text-sm">Email Us</p>
            <p className="text-xs text-espresso/30">hello@planvietnam.com</p>
          </div>
        </div>

        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div className="grid sm:grid-cols-2 gap-4">
            <Input placeholder="Your name" className="rounded-xl border-espresso/10 bg-white/60 h-11" />
            <Input type="email" placeholder="Your email" className="rounded-xl border-espresso/10 bg-white/60 h-11" />
          </div>
          <Input placeholder="Subject" className="rounded-xl border-espresso/10 bg-white/60 h-11" />
          <Textarea placeholder="How can we help?" rows={5} className="rounded-xl border-espresso/10 bg-white/60" />
          <Button className="btn-magnetic rounded-full px-8 py-6 bg-espresso text-cream hover:bg-espresso/90 w-full sm:w-auto group">
            <Send className="h-4 w-4 mr-2" /> Send Message
          </Button>
        </form>
      </div>
    </div>
  );
}
