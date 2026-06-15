import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CalendarDays, MessageCircle, Map } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-2xl font-bold mb-6">My Dashboard</h1>

      <div className="grid sm:grid-cols-3 gap-4 mb-8">
        {[
          {
            icon: CalendarDays,
            label: "My Bookings",
            href: "/account/bookings",
            value: "0",
            color: "text-blue-500",
          },
          {
            icon: Map,
            label: "Saved Itineraries",
            href: "/account/itineraries",
            value: "0",
            color: "text-green-500",
          },
          {
            icon: MessageCircle,
            label: "AI Chat History",
            href: "/plan/chat",
            value: "—",
            color: "text-purple-500",
          },
        ].map((item) => (
          <Link key={item.label} href={item.href}>
            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <item.icon className={`h-8 w-8 ${item.color} mb-3`} />
                <p className="text-2xl font-bold">{item.value}</p>
                <p className="text-sm text-gray-500">{item.label}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <div className="text-center py-8 border rounded-xl bg-gray-50">
        <h2 className="font-semibold text-lg mb-2">Plan Your Next Trip</h2>
        <p className="text-gray-500 text-sm mb-4">
          Let our AI create your perfect Vietnam itinerary.
        </p>
        <Link href="/plan/chat">
          <Button>Start Planning</Button>
        </Link>
      </div>
    </div>
  );
}
