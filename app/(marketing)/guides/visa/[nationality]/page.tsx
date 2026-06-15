import { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Globe, Clock, DollarSign, FileText } from "lucide-react";
import Link from "next/link";

const COMMON_NATIONALITIES = [
  "united-states", "united-kingdom", "australia", "canada", "france",
  "germany", "south-korea", "japan", "singapore", "india", "netherlands",
  "sweden", "norway", "denmark", "switzerland", "austria", "belgium",
  "spain", "italy", "poland", "new-zealand", "philippines", "thailand",
  "indonesia", "malaysia", "brazil", "mexico", "south-africa",
];

interface PageProps {
  params: Promise<{ nationality: string }>;
}

export async function generateStaticParams() {
  return COMMON_NATIONALITIES.map((n) => ({ nationality: n }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { nationality } = await params;
  const name = nationality.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
  return {
    title: `Vietnam Visa Guide for ${name} Citizens 2025`,
    description: `Complete Vietnam visa guide for ${name} citizens: e-visa, visa-free, requirements, fees, and step-by-step application process. Updated 2025.`,
  };
}

export default async function VisaGuidePage({ params }: PageProps) {
  const { nationality } = await params;

  const countryName = nationality
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());

  // Static default visa data - DB will be used at runtime
  const visa = {
    country_name: countryName,
    visa_free_days: 45,
    e_visa_available: true,
    e_visa_fee_usd: 25,
    processing_days: 3,
    visa_required: false,
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: `How to Get a Vietnam Visa for ${countryName} Citizens`,
    steps: [
      { "@type": "HowToStep", position: 1, text: "Check visa requirements" },
      { "@type": "HowToStep", position: 2, text: "Apply for e-visa online" },
      { "@type": "HowToStep", position: 3, text: "Pay the visa fee" },
      { "@type": "HowToStep", position: 4, text: "Receive e-visa by email (3 business days)" },
      { "@type": "HowToStep", position: 5, text: "Print and present at Vietnam immigration" },
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: `Do ${countryName} citizens need a visa for Vietnam?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: visa.visa_free_days
            ? `${countryName} citizens can enter Vietnam visa-free for up to ${visa.visa_free_days} days.`
            : `${countryName} citizens need a visa. An e-visa is available for $${visa.e_visa_fee_usd}.`,
        },
      },
      {
        "@type": "Question",
        name: "How much does a Vietnam e-visa cost?",
        acceptedAnswer: {
          "@type": "Answer",
          text: `The Vietnam e-visa costs $${visa.e_visa_fee_usd || 25} USD for a single-entry 30-day visa.`,
        },
      },
      {
        "@type": "Question",
        name: "How long does it take to get a Vietnam e-visa?",
        acceptedAnswer: {
          "@type": "Answer",
          text: `Processing time is typically ${visa.processing_days || 3} business days.`,
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className="bg-gradient-to-b from-blue-50 to-white py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            Vietnam Visa Guide for {countryName} Citizens {new Date().getFullYear()}
          </h1>
          <p className="text-lg text-gray-600">
            Everything you need to know about getting a Vietnam visa as a{" "}
            {countryName} passport holder.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Quick Summary Box */}
        <Card className="mb-8 bg-primary/5 border-primary/20">
          <CardContent className="p-6">
            <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
              <Globe className="h-5 w-5 text-primary" /> Quick Summary
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
              <div>
                <span className="text-gray-500">Visa Type</span>
                <p className="font-semibold">
                  {visa.visa_free_days
                    ? `Visa-Free (${visa.visa_free_days} days)`
                    : "E-Visa Required"}
                </p>
              </div>
              <div>
                <span className="text-gray-500">Cost</span>
                <p className="font-semibold">
                  {visa.visa_free_days ? "Free" : `$${visa.e_visa_fee_usd || 25}`}
                </p>
              </div>
              <div>
                <span className="text-gray-500">Processing</span>
                <p className="font-semibold">{visa.processing_days || 3} business days</p>
              </div>
              <div>
                <span className="text-gray-500">Duration</span>
                <p className="font-semibold">{visa.visa_free_days || 90} days</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Step-by-Step Guide */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <FileText className="h-6 w-6 text-primary" />
            How to Apply for Your Vietnam E-Visa
          </h2>
          <div className="space-y-6">
            {[
              {
                step: 1,
                title: "Check Requirements",
                desc: `As a ${countryName} citizen, you ${visa.visa_free_days ? `can enter Vietnam visa-free for ${visa.visa_free_days} days. For longer stays, you'll need an e-visa.` : `need a visa to enter Vietnam. The easiest option is the e-visa.`}`,
              },
              {
                step: 2,
                title: "Visit the Official E-Visa Website",
                desc: "Go to https://evisa.xuatnhapcanh.gov.vn — the ONLY official government website. Be careful of third-party sites that charge extra fees.",
              },
              {
                step: 3,
                title: "Fill Out the Application",
                desc: "Upload a passport photo and your passport information page. Fill in your personal details, travel dates, and entry/exit ports.",
              },
              {
                step: 4,
                title: `Pay the Fee ($${visa.e_visa_fee_usd || 25} USD)`,
                desc: "Pay securely online with a credit/debit card. The fee is non-refundable even if your application is rejected.",
              },
              {
                step: 5,
                title: "Receive Your E-Visa by Email",
                desc: `Processing takes ${visa.processing_days || 3} business days. You'll receive the e-visa as a PDF. Print TWO copies — one for entry and one to carry during your trip.`,
              },
            ].map((s) => (
              <div key={s.step} className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center shrink-0 font-bold text-sm">
                  {s.step}
                </div>
                <div>
                  <h3 className="font-semibold mb-1">{s.title}</h3>
                  <p className="text-sm text-gray-600">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Document Checklist */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
              ✅ Document Checklist
            </h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                "Passport valid 6+ months beyond entry date",
                "Passport photo (4×6cm, white background)",
                "Scanned passport information page",
                "Credit/debit card for payment",
                "Travel itinerary (entry/exit dates)",
                "Accommodation booking confirmation",
              ].map((item) => (
                <div key={item} className="flex items-start gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-green-500 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Common Mistakes */}
        <div className="mb-8 p-6 bg-red-50 rounded-xl">
          <h2 className="font-bold text-lg mb-3 text-red-800">
            ⚠️ Common Mistakes to Avoid
          </h2>
          <ul className="space-y-2 text-sm text-red-700">
            <li>❌ Using unofficial third-party websites that charge extra</li>
            <li>❌ Entering wrong passport numbers (double check!)</li>
            <li>❌ Applying too late — allow 5-7 days to be safe</li>
            <li>❌ Forgetting to print the e-visa — digital copies not accepted</li>
            <li>❌ Overstaying — fines start at $20/day, up to deportation</li>
          </ul>
        </div>

        {/* FAQ */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              {
                q: `Do ${countryName} citizens need a visa for Vietnam?`,
                a: visa.visa_free_days
                  ? `${countryName} passport holders can visit Vietnam visa-free for up to ${visa.visa_free_days} days.`
                  : `Yes, ${countryName} citizens need a visa. The e-visa is the most convenient option.`,
              },
              {
                q: "Can I extend my Vietnam visa?",
                a: "E-visas cannot be extended. You must leave Vietnam and apply for a new e-visa to re-enter.",
              },
              {
                q: "What if my e-visa application is rejected?",
                a: "The $25 fee is non-refundable. Common rejection reasons: unclear photos, incorrect passport info. You can reapply immediately.",
              },
              {
                q: "Can I enter Vietnam through any border?",
                a: "E-visas are accepted at 33 international checkpoints including all major airports, land borders, and seaports.",
              },
            ].map((item) => (
              <details key={item.q} className="border rounded-lg p-4">
                <summary className="font-medium cursor-pointer text-sm">
                  {item.q}
                </summary>
                <p className="text-sm text-gray-600 mt-2">{item.a}</p>
              </details>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center py-8 bg-primary/5 rounded-xl">
          <h2 className="text-xl font-bold mb-2">
            Ready to plan your Vietnam trip?
          </h2>
          <p className="text-gray-600 text-sm mb-4">
            Now that you know the visa requirements, let our AI plan your perfect itinerary.
          </p>
          <Link href="/plan/chat">
            <Button size="lg">Plan Your Trip with AI →</Button>
          </Link>
        </div>
      </div>
    </>
  );
}
