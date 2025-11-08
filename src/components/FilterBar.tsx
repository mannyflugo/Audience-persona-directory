import { Doc } from "../../convex/_generated/dataModel";

interface FilterBarProps {
  taxonomies: Doc<"taxonomies">[];
  filters: {
    platform: string;
    niche: string;
    funnelStage: string;
  };
  onFiltersChange: (filters: any) => void;
}

export function FilterBar({ taxonomies, filters, onFiltersChange }: FilterBarProps) {
  const platformTaxonomy = taxonomies.find(t => t.key === "platform");
  const nicheTaxonomy = taxonomies.find(t => t.key === "niche");
  const stageTaxonomy = taxonomies.find(t => t.key === "funnelStage");

  const handleFilterChange = (key: string, value: string) => {
    onFiltersChange({
      ...filters,
      [key]: value === "all" ? "" : value,
    });
  };

  const clearFilters = () => {
    onFiltersChange({
      platform: "",
      niche: "",
      funnelStage: "",
    });
  };

  const hasActiveFilters = filters.platform || filters.niche || filters.funnelStage;

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex flex-wrap gap-4 items-center">
        <h3 className="text-lg font-semibold text-gray-900">Filter Audiences</h3>
        
        <div className="flex flex-wrap gap-4 flex-1">
          {/* Platform Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Platform
            </label>
            <select
              value={filters.platform || "all"}
              onChange={(e) => handleFilterChange("platform", e.target.value)}
              className="block w-40 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-sm"
            >
              <option value="all">All Platforms</option>
              {platformTaxonomy?.values.map((platform) => (
                <option key={platform} value={platform}>
                  {platform}
                </option>
              ))}
            </select>
          </div>

          {/* Niche Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Niche
            </label>
            <select
              value={filters.niche || "all"}
              onChange={(e) => handleFilterChange("niche", e.target.value)}
              className="block w-40 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-sm"
            >
              <option value="all">All Niches</option>
              {nicheTaxonomy?.values.map((niche) => (
                <option key={niche} value={niche}>
                  {niche}
                </option>
              ))}
            </select>
          </div>

          {/* Funnel Stage Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Funnel Stage
            </label>
            <select
              value={filters.funnelStage || "all"}
              onChange={(e) => handleFilterChange("funnelStage", e.target.value)}
              className="block w-40 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-sm"
            >
              <option value="all">All Stages</option>
              {stageTaxonomy?.values.map((stage) => (
                <option key={stage} value={stage}>
                  {stage}
                </option>
              ))}
            </select>
          </div>
        </div>

        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors"
          >
            Clear Filters
          </button>
        )}
      </div>
    </div>
  );
}
