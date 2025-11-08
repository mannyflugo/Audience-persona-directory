import { useQuery } from "convex/react";
import { api } from "../convex/_generated/api";
import { useState } from "react";
import { AudienceCard } from "./components/AudienceCard";
import { AudienceDetail } from "./components/AudienceDetail";
import { FilterBar } from "./components/FilterBar";
import { SeedButton } from "./components/SeedButton";
import { Toaster } from "sonner";

export default function App() {
  const [selectedAudience, setSelectedAudience] = useState<string | null>(null);
  const [filters, setFilters] = useState({
    platform: "",
    niche: "",
    funnelStage: "",
  });

  const audiences = useQuery(api.audiences.list, filters);
  const taxonomies = useQuery(api.audiences.getTaxonomies);

  if (audiences === undefined || taxonomies === undefined) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (selectedAudience) {
    return (
      <AudienceDetail 
        slug={selectedAudience} 
        onBack={() => setSelectedAudience(null)} 
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Audience Persona Directory
              </h1>
              <p className="text-gray-600 mt-2">
                Browse, filter, and discover target audiences for your brand or product
              </p>
            </div>
            <SeedButton />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <FilterBar 
          taxonomies={taxonomies}
          filters={filters}
          onFiltersChange={setFilters}
        />

        <div className="mt-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-gray-900">
              {audiences.length} Audience{audiences.length !== 1 ? 's' : ''} Found
            </h2>
          </div>

          {audiences.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">
                No audiences match your current filters. Try adjusting your selection.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {audiences.map((audience) => (
                <AudienceCard
                  key={audience._id}
                  audience={audience}
                  onClick={() => setSelectedAudience(audience.slug)}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      <Toaster />
    </div>
  );
}
