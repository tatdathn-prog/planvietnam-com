import { TourCard } from "./TourCard";
import type { Tour } from "@/types/tour";

interface TourGridProps {
  tours: Tour[];
}

export function TourGrid({ tours }: TourGridProps) {
  if (tours.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-gray-500 text-lg">No tours found matching your filters.</p>
        <p className="text-gray-400 text-sm mt-1">Try adjusting your criteria.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {tours.map((tour) => (
        <TourCard key={tour.id} tour={tour} />
      ))}
    </div>
  );
}
