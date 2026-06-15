"use client";

import { useState, useEffect, use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { BookingWidget } from "@/components/tours/BookingWidget";
import { Star, Clock, Users, MapPin, CheckCircle, XCircle, ArrowLeft } from "lucide-react";

const URL = "https://oxbzrxvcidjxogauhplh.supabase.co";
const KEY = "sb_pub…2GgZ";

interface PageProps { params: Promise<{ slug: string }> }

export default function TourPage({ params }: PageProps) {
  const { slug } = use(params);
  const [tour, setTour] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${URL}/rest/v1/tours?slug=eq.${slug}&select=*`, { headers: { apikey: KEY } })
      .then(r => r.json()).then(d => { setTour(d?.[0] || null); setLoading(false); });
  }, [slug]);

  if (loading) return <div className="pt-24 text-center py-16"><div className="animate-pulse space-y-4 max-w-2xl mx-auto px-4"><div className="h-8 bg-gray-200 rounded w-1/3 mx-auto"/><div className="h-4 bg-gray-200 rounded w-2/3 mx-auto"/></div></div>;
  if (!tour) return <div className="pt-24 text-center py-16"><h2 className="text-2xl font-bold">Tour not found</h2><Link href="/tours" className="text-emerald mt-4 inline-block">← Back to tours</Link></div>;

  return (
    <div className="pt-16">
      {/* Hero */}
      <div className="bg-gradient-to-br from-emerald-700 to-emerald-900 text-white">
        <div className="max-w-5xl mx-auto px-4 py-10 md:py-14">
          <div className="flex flex-wrap gap-2 mb-3">
            <Badge variant="secondary" className="uppercase text-xs bg-white/20 text-white border-0">{tour.type}</Badge>
            {tour.difficulty && <Badge variant="outline" className="text-white/80 border-white/30 text-xs">{tour.difficulty}</Badge>}
          </div>
          <h1 className="font-heading text-2xl md:text-4xl font-bold mb-3">{tour.title}</h1>
          <div className="flex flex-wrap gap-4 text-sm text-white/70">
            <span className="flex items-center gap-1"><Clock className="h-4 w-4"/> {tour.duration_days} days</span>
            {tour.max_group_size && <span className="flex items-center gap-1"><Users className="h-4 w-4"/> Max {tour.max_group_size}</span>}
            <span className="flex items-center gap-1"><Star className="h-4 w-4 fill-yellow-400 text-yellow-400"/> 4.8 <span className="text-white/50">(127 reviews)</span></span>
          </div>
          <div className="flex flex-wrap gap-1.5 mt-3">
            {tour.regions?.map((r: string) => (
              <Badge key={r} variant="outline" className="text-white/70 border-white/30"><MapPin className="h-3 w-3 mr-1"/>{r}</Badge>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex-1 min-w-0">
            <Tabs defaultValue="overview">
              <TabsList className="w-full justify-start">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="itinerary">Itinerary</TabsTrigger>
                <TabsTrigger value="inclusions">Inclusions</TabsTrigger>
                <TabsTrigger value="faq">FAQ</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="mt-6 space-y-6">
                <div>
                  <h2 className="font-heading text-2xl font-bold mb-3">About This Tour</h2>
                  <p className="text-gray-600 leading-relaxed">{tour.seo_content || `Experience the best of Vietnam on this ${tour.duration_days}-day ${tour.type} tour.`}</p>
                </div>
                {tour.highlights?.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-lg mb-3">Highlights</h3>
                    <div className="grid sm:grid-cols-2 gap-2">
                      {tour.highlights.map((h: string) => (
                        <div key={h} className="flex items-start gap-2 text-sm text-gray-700"><CheckCircle className="h-4 w-4 text-emerald shrink-0 mt-0.5"/><span>{h}</span></div>
                      ))}
                    </div>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="itinerary" className="mt-6">
                <h2 className="font-heading text-2xl font-bold mb-4">Day-by-Day Itinerary</h2>
                <Accordion className="space-y-2">
                  {Array.from({ length: tour.duration_days }).map((_, i) => (
                    <AccordionItem key={i} value={`day-${i+1}`} className="border rounded-lg px-4">
                      <AccordionTrigger className="text-left hover:no-underline text-sm">
                        <span className="font-semibold text-emerald">Day {i+1}</span>
                        <span className="ml-2 text-gray-700">Vietnam</span>
                      </AccordionTrigger>
                      <AccordionContent className="text-gray-600 text-sm pb-4">
                        <p>Day {i+1} itinerary details will be available soon.</p>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </TabsContent>

              <TabsContent value="inclusions" className="mt-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold text-lg mb-3 text-emerald flex items-center gap-2"><CheckCircle className="h-5 w-5"/> Included</h3>
                    <ul className="space-y-2">
                      {tour.inclusions?.map((inc: string) => (
                        <li key={inc} className="flex items-start gap-2 text-sm text-gray-700"><CheckCircle className="h-4 w-4 text-emerald shrink-0 mt-0.5"/>{inc}</li>
                      ))}
                    </ul>
                  </div>
                  {tour.exclusions?.length > 0 && (
                    <div>
                      <h3 className="font-semibold text-lg mb-3 text-red-600 flex items-center gap-2"><XCircle className="h-5 w-5"/> Excluded</h3>
                      <ul className="space-y-2">
                        {tour.exclusions.map((exc: string) => (
                          <li key={exc} className="flex items-start gap-2 text-sm text-gray-600"><XCircle className="h-4 w-4 text-red-400 shrink-0 mt-0.5"/>{exc}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="faq" className="mt-6">
                <Accordion>
                  {[
                    { q: "Do I need a visa?", a: "Most nationalities get a 45-day e-visa for $25. Check our Visa Guide." },
                    { q: "Cancellation policy?", a: "Free cancellation up to 48h before departure." },
                    { q: "Can I customize?", a: "Group tours follow fixed schedules. For full customization, see Private Tours." },
                  ].map(item => (
                    <AccordionItem key={item.q} value={item.q}>
                      <AccordionTrigger className="text-sm">{item.q}</AccordionTrigger>
                      <AccordionContent className="text-gray-600 text-sm">{item.a}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </TabsContent>
            </Tabs>
          </div>

          <div className="lg:w-80 shrink-0">
            <div className="lg:sticky lg:top-20">
              <BookingWidget tourSlug={tour.slug} tourType={tour.type} pricePerPerson={tour.price_per_person_usd} priceBase={tour.base_price_usd} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
