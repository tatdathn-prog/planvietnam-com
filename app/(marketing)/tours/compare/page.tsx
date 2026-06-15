import { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, XCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Group vs Private Tours — Which is Right for You?",
  description: "Compare Vietnam group tours vs private tours. Prices, flexibility, group size, and experience. Find the right tour type for your Vietnam trip.",
};

const COMPARISON = [
  { feature: "Price", group: "From $299/person", private: "From $1,500/group", groupWin: true },
  { feature: "Flexibility", group: "Fixed itinerary & dates", private: "Fully customizable", groupWin: false },
  { feature: "Group Size", group: "8–16 people", private: "Just your party (2–10)", groupWin: false },
  { feature: "Guide", group: "Shared guide", private: "Private guide for you", groupWin: false },
  { feature: "Transport", group: "Shared bus/van", private: "Private vehicle", groupWin: false },
  { feature: "Hotels", group: "Standard 3★ hotels", private: "Your choice (3–5★)", groupWin: false },
  { feature: "Schedule", group: "Fixed departure dates", private: "Any date you want", groupWin: false },
  { feature: "Meals", group: "Set menu", private: "Your preferences", groupWin: false },
  { feature: "Best For", group: "Solo travelers, budget", private: "Families, couples, groups", groupWin: null },
];

export default function ComparePage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-3xl font-bold mb-2">Group vs Private Tours</h1>
      <p className="text-gray-600 mb-8">Find the right tour type for your Vietnam adventure.</p>

      <div className="overflow-x-auto mb-12">
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left py-3 w-1/4">Feature</th>
              <th className="text-left py-3 w-1/3">
                <Badge variant="default">Group Tours</Badge>
              </th>
              <th className="text-left py-3 w-1/3">
                <Badge variant="secondary">Private Tours</Badge>
              </th>
            </tr>
          </thead>
          <tbody>
            {COMPARISON.map((row) => (
              <tr key={row.feature} className="border-b">
                <td className="py-3 font-medium text-sm">{row.feature}</td>
                <td className="py-3 text-sm">
                  {row.groupWin === true && <CheckCircle className="h-4 w-4 text-green-500 inline mr-1" />}
                  {row.groupWin === false && <XCircle className="h-4 w-4 text-gray-300 inline mr-1" />}
                  {row.group}
                </td>
                <td className="py-3 text-sm">
                  {row.groupWin === false && <CheckCircle className="h-4 w-4 text-green-500 inline mr-1" />}
                  {row.groupWin === true && <XCircle className="h-4 w-4 text-gray-300 inline mr-1" />}
                  {row.private}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Link href="/tours/group">
          <Button variant="outline" className="w-full h-16 text-lg">Browse Group Tours →</Button>
        </Link>
        <Link href="/tours/private">
          <Button className="w-full h-16 text-lg">Browse Private Tours →</Button>
        </Link>
      </div>
    </div>
  );
}
