import { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Best Time to Visit Vietnam 2025 — Month by Month Guide",
  description:
    "Discover the best time to visit Vietnam with our month-by-month weather guide. North, Central & South Vietnam seasons, festivals, and travel tips.",
};

const MONTHS = [
  { name: "January", north: "❄️ Cool & dry (14-20°C)", central: "🌤️ Pleasant (19-24°C)", south: "☀️ Dry & sunny (25-32°C)", rating: "⭐⭐⭐⭐⭐", note: "Perfect time nationwide. Tet (Lunar New Year) usually falls in Jan/Feb." },
  { name: "February", north: "🌤️ Cool (16-22°C)", central: "🌤️ Mild (20-25°C)", south: "☀️ Hot & dry (26-34°C)", rating: "⭐⭐⭐⭐⭐", note: "Tet celebrations. Great weather everywhere." },
  { name: "March", north: "🌤️ Pleasant (18-25°C)", central: "🌤️ Warm (22-27°C)", south: "☀️ Hot (27-35°C)", rating: "⭐⭐⭐⭐⭐", note: "Ideal for all regions. Sapa rice terraces are lush green." },
  { name: "April", north: "🌤️ Warm (22-28°C)", central: "☀️ Hot (25-30°C)", south: "☀️ Very hot (28-36°C)", rating: "⭐⭐⭐⭐", note: "Good time. South gets hot. Reunification Day (Apr 30)." },
  { name: "May", north: "🌧️ Hot, some rain (25-33°C)", central: "☀️ Hot (27-33°C)", south: "🌧️ Rainy season starts (26-34°C)", rating: "⭐⭐⭐", note: "Shoulder season. Good deals. South has afternoon showers." },
  { name: "June", north: "🌧️ Hot & humid (27-36°C)", central: "☀️ Hot & dry (28-35°C)", south: "🌧️ Heavy rain (25-33°C)", rating: "⭐⭐⭐", note: "Best month for Central Vietnam. Avoid South if possible." },
  { name: "July", north: "🌧️ Hot, occasional rain (27-36°C)", central: "☀️ Hot (28-36°C)", south: "🌧️ Monsoon (24-32°C)", rating: "⭐⭐", note: "Good for Central Vietnam beaches. North OK. South wet." },
  { name: "August", north: "🌧️ Rainy (26-34°C)", central: "☀️ Hot (28-36°C)", south: "🌧️ Monsoon (24-32°C)", rating: "⭐⭐", note: "Best for Central coast. Da Nang/Hoi An beaches are great." },
  { name: "September", north: "🌧️ Rainy (25-32°C)", central: "🌧️ Typhoon risk (26-33°C)", south: "🌧️ Heavy rain (24-31°C)", rating: "⭐", note: "Worst month nationally. Typhoons possible in Central. Avoid if possible." },
  { name: "October", north: "🌤️ Cooling (22-29°C)", central: "🌧️ Typhoon risk (24-30°C)", south: "🌧️ Rain easing (24-31°C)", rating: "⭐⭐⭐", note: "North improves. Central still risky. Good time for Hanoi." },
  { name: "November", north: "🌤️ Cool & dry (18-25°C)", central: "🌤️ Rain easing (22-28°C)", south: "🌤️ Dry season begins (25-32°C)", rating: "⭐⭐⭐⭐", note: "Excellent month. Peak season starts. Book early." },
  { name: "December", north: "❄️ Cool (15-22°C)", central: "🌤️ Pleasant (20-26°C)", south: "☀️ Dry & sunny (24-31°C)", rating: "⭐⭐⭐⭐⭐", note: "Peak season. Christmas & New Year. Book well in advance." },
];

export default function BestTimePage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-8 max-w-5xl">
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">
          Best Time to Visit Vietnam 2025
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Vietnam stretches 1,650km from north to south, so the weather varies dramatically by region. Here&apos;s when to go where.
        </p>
      </div>

      {/* Quick Summary */}
      <div className="grid sm:grid-cols-3 gap-4 mb-12">
        {[
          { region: "North Vietnam", best: "Oct–Apr", worst: "May–Sep", color: "bg-blue-50" },
          { region: "Central Vietnam", best: "Feb–Aug", worst: "Sep–Nov", color: "bg-green-50" },
          { region: "South Vietnam", best: "Nov–Apr", worst: "May–Oct", color: "bg-orange-50" },
        ].map((r) => (
          <div key={r.region} className={`${r.color} p-4 rounded-xl`}>
            <h3 className="font-bold">{r.region}</h3>
            <p className="text-sm mt-1">Best: <strong>{r.best}</strong></p>
            <p className="text-sm">Avoid: <span className="text-red-600">{r.worst}</span></p>
          </div>
        ))}
      </div>

      {/* Month-by-Month */}
      <div className="overflow-x-auto mb-12">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b">
              <th className="text-left py-2">Month</th>
              <th className="text-left py-2">North</th>
              <th className="text-left py-2">Central</th>
              <th className="text-left py-2">South</th>
              <th className="text-left py-2">Rating</th>
              <th className="text-left py-2">Notes</th>
            </tr>
          </thead>
          <tbody>
            {MONTHS.map((m) => (
              <tr key={m.name} className="border-b hover:bg-gray-50">
                <td className="py-3 font-medium">{m.name}</td>
                <td className="py-3">{m.north}</td>
                <td className="py-3">{m.central}</td>
                <td className="py-3">{m.south}</td>
                <td className="py-3">{m.rating}</td>
                <td className="py-3 text-gray-500 max-w-[200px]">{m.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* CTA */}
      <div className="text-center py-8 bg-primary/5 rounded-xl">
        <h2 className="text-xl font-bold mb-2">Ready to plan around the weather?</h2>
        <Link href="/plan/chat">
          <Button size="lg">Plan Your Trip with AI →</Button>
        </Link>
      </div>
    </div>
  );
}
