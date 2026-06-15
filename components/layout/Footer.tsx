import Link from "next/link";
import { Sparkles, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

const footerLinks = [
  { title: "Explore", links: [
    { href: "/tours/group", label: "Group Tours" },
    { href: "/tours/private", label: "Private Tours" },
    { href: "/tours/compare", label: "Compare Tours" },
    { href: "/destinations", label: "Destinations" },
  ]},
  { title: "Plan", links: [
    { href: "/plan/chat", label: "AI Trip Planner" },
    { href: "/guides/visa/us-citizens", label: "Visa Guide" },
    { href: "/guides/best-time-to-visit", label: "Best Time to Visit" },
  ]},
  { title: "Company", links: [
    { href: "/about", label: "About Us" },
    { href: "/contact", label: "Contact" },
    { href: "/blog", label: "Travel Blog" },
  ]},
];

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-5xl mx-auto px-4 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10">
          <div className="col-span-2 md:col-span-2">
            <Link href="/" className="font-heading font-bold text-white text-xl tracking-tight">PlanVietnam</Link>
            <p className="text-sm text-gray-500 mt-3 max-w-xs leading-relaxed">
              AI-powered Vietnam travel planning. Crafted with care for the modern traveler.
            </p>
            <Link href="/plan/chat" className="inline-block mt-5">
              <Button size="sm" className="rounded-full px-5 bg-emerald text-white hover:bg-emerald/90 btn-magnetic text-xs font-semibold">
                <Sparkles className="h-3 w-3 mr-1.5" /> Plan with AI
              </Button>
            </Link>
          </div>
          {footerLinks.map(g => (
            <div key={g.title}>
              <h4 className="font-heading font-bold text-white text-sm mb-4 tracking-wide">{g.title}</h4>
              <ul className="space-y-2.5">
                {g.links.map(l => (
                  <li key={l.href}><Link href={l.href} className="text-xs text-gray-500 hover:text-white transition-colors">{l.label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mt-14 pt-6 border-t border-gray-800">
          <p className="text-xs text-gray-600">© {new Date().getFullYear()} PlanVietnam. All rights reserved.</p>
          <div className="flex items-center gap-6 text-xs text-gray-600">
            <Link href="/privacy" className="hover:text-gray-400">Privacy</Link>
            <Link href="/terms" className="hover:text-gray-400">Terms</Link>
            <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> Vietnam</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
