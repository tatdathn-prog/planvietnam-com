"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sparkles, Menu, X, ChevronDown } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/tours", label: "Tours" },
  { href: "/destinations", label: "Destinations" },
  { href: "/plan/chat", label: "Plan Trip" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 bg-white/90 backdrop-blur-md border-b border-emerald/10">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <svg width="38" height="38" viewBox="0 0 36 36" fill="none" className="text-emerald shrink-0 transition-transform duration-300 group-hover:scale-110">
              {/* Outer rings */}
              <circle cx="18" cy="18" r="16" stroke="currentColor" strokeWidth="1" opacity="0.15"/>
              <circle cx="18" cy="18" r="14.5" stroke="currentColor" strokeWidth="0.6" opacity="0.3"/>
              {/* Compass rose — 4-point star */}
              <path d="M18 4L20 16L32 18L20 20L18 32L16 20L4 18L16 16Z" fill="currentColor" opacity="0.9"/>
              <path d="M18 4L20 16L32 18L20 20L18 32L16 20L4 18L16 16Z" fill="white" opacity="0.25"/>
              {/* Inner detail */}
              <circle cx="18" cy="18" r="2.5" fill="white" opacity="0.4"/>
              <circle cx="18" cy="18" r="1.2" fill="currentColor"/>
              {/* N marker */}
              <text x="18" y="8" textAnchor="middle" fontSize="3.5" fontWeight="700" fill="currentColor" opacity="0.7">N</text>
            </svg>
            <div className="flex flex-col">
              <span className="font-heading text-2xl text-gray-900 leading-none tracking-tight">
                PlanVietnam<span className="text-emerald italic font-medium">.vn</span>
              </span>
              <span className="text-[11px] font-body text-gray-400 tracking-wider mt-0.5">
                Plan your Vietnam trip in minutes
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-1.5 rounded-full text-sm font-medium text-gray-700 transition-colors ${
                  link.label === "Contact"
                    ? "ml-2 border border-emerald/20 text-emerald hover:bg-emerald hover:text-white"
                    : "text-gray-600 hover:text-emerald hover:bg-emerald/5"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/plan/chat" className="ml-3">
              <Button size="sm" className="rounded-full px-4 text-xs font-semibold bg-emerald text-white hover:bg-emerald/90 btn-magnetic">
                <Sparkles className="h-3.5 w-3.5 mr-1.5" />
                Plan with AI
              </Button>
            </Link>
          </nav>

          <button onClick={() => setOpen(!open)} className="lg:hidden relative w-8 h-8 flex items-center justify-center" aria-label="Menu">
            <Menu className={`h-5 w-5 absolute transition-all duration-500 ${open ? 'opacity-0 rotate-90' : 'opacity-100'}`} />
            <X className={`h-5 w-5 absolute transition-all duration-500 ${open ? 'opacity-100' : 'opacity-0 -rotate-90'}`} />
          </button>
        </div>
      </header>

      {/* Mobile overlay */}
      <div className={`fixed inset-0 z-40 transition-all duration-500 ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div className="absolute inset-0 bg-white/98 backdrop-blur-xl" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full gap-5">
          {navLinks.map((link, i) => (
            <Link key={link.href} href={link.href} onClick={() => setOpen(false)}
              className={`font-heading text-2xl text-gray-800 hover:text-emerald transition-all duration-500 ${open ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}
              style={{ transitionDelay: open ? `${100 + i * 60}ms` : '0ms' }}>
              {link.label}
            </Link>
          ))}
          <Link href="/plan/chat" onClick={() => setOpen(false)}
            className={`mt-4 transition-all duration-500 ${open ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}
            style={{ transitionDelay: open ? `${100 + navLinks.length * 60}ms` : '0ms' }}>
            <Button size="lg" className="rounded-full px-8 bg-emerald text-white hover:bg-emerald/90"><Sparkles className="h-4 w-4 mr-2" /> Plan with AI</Button>
          </Link>
        </div>
      </div>
    </>
  );
}
