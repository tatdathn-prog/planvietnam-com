import { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Vietnam Travel Blog — Tips, Guides & Stories",
  description: "Expert Vietnam travel tips, destination guides, and travel stories. Plan your perfect Vietnam trip with our AI-powered travel blog.",
};

export default function BlogPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-3xl font-bold mb-2">Vietnam Travel Blog</h1>
      <p className="text-gray-600 mb-8">Tips, guides, and stories for your Vietnam adventure.</p>

      <div className="grid md:grid-cols-3 gap-6 mb-12">
        {[
          { title: "Top 10 Must-Try Vietnamese Dishes", category: "Food", read: "8 min" },
          { title: "How to Cross the Street in Vietnam (Seriously)", category: "Tips", read: "5 min" },
          { title: "Hoi An: Beyond the Lanterns", category: "Destinations", read: "10 min" },
          { title: "Packing for Vietnam: What to Bring", category: "Tips", read: "6 min" },
          { title: "Vietnamese Coffee Culture Guide", category: "Food", read: "7 min" },
          { title: "Sa Pa Trekking: Beginner's Guide", category: "Adventure", read: "9 min" },
        ].map((post) => (
          <Link
            key={post.title}
            href="/blog"
            className="border rounded-xl p-5 hover:shadow-md transition-shadow"
          >
            <p className="text-xs text-primary font-medium mb-1">{post.category}</p>
            <h3 className="font-semibold leading-snug mb-2">{post.title}</h3>
            <p className="text-xs text-gray-400">{post.read} read</p>
          </Link>
        ))}
      </div>

      <div className="text-center py-8 bg-gray-50 rounded-xl">
        <h2 className="text-xl font-bold mb-2">Want personalized advice?</h2>
        <p className="text-gray-600 text-sm mb-4">Chat with our AI travel expert for custom recommendations.</p>
        <Link href="/plan/chat">
          <Button>Ask AI Concierge →</Button>
        </Link>
      </div>
    </div>
  );
}
