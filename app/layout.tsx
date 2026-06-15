import type { Metadata } from "next";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "PlanVietnam · AI-Powered Vietnam Travel Planning",
    template: "%s · PlanVietnam",
  },
  description:
    "Plan your Vietnam trip in minutes with AI. Group tours, private tours, visa guides, and 24/7 AI concierge. Book with confidence, travel with joy.",
  metadataBase: new URL("https://planvietnam.com"),
  keywords: [
    "Vietnam travel",
    "Vietnam tours",
    "Vietnam tour packages",
    "Vietnam itinerary",
    "AI travel planner",
  ],
  openGraph: {
    title: "PlanVietnam · AI-Powered Vietnam Travel Planning",
    description: "Plan your Vietnam trip in minutes with AI. Group tours, private tours, visa guides, and 24/7 AI concierge.",
    url: "https://planvietnam.com",
    siteName: "PlanVietnam",
    locale: "en_US",
    type: "website",
  },
  robots: { index: false, follow: false },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col" style={{ backgroundColor: '#faf7f2' }}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
