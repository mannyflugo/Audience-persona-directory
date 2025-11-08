import { Doc } from "../../convex/_generated/dataModel";

interface AudienceCardProps {
  audience: Doc<"audiences">;
  onClick: () => void;
}

export function AudienceCard({ audience, onClick }: AudienceCardProps) {
  return (
    <div 
      className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow cursor-pointer"
      onClick={onClick}
    >
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">
          {audience.name}
        </h3>
        <div className="flex gap-1">
          {audience.scores.marketSize >= 7 && (
            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
              High Volume
            </span>
          )}
          {audience.scores.urgency >= 8 && (
            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
              Urgent
            </span>
          )}
        </div>
      </div>

      <p className="text-sm text-gray-600 mb-4 line-clamp-2">
        {audience.oneLiner}
      </p>

      <div className="space-y-3">
        <div>
          <p className="text-xs font-medium text-gray-500 mb-1">PLATFORMS</p>
          <div className="flex flex-wrap gap-1">
            {audience.platforms.slice(0, 3).map((platform) => (
              <span 
                key={platform}
                className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-blue-100 text-blue-800"
              >
                {platform}
              </span>
            ))}
            {audience.platforms.length > 3 && (
              <span className="text-xs text-gray-500">
                +{audience.platforms.length - 3} more
              </span>
            )}
          </div>
        </div>

        <div>
          <p className="text-xs font-medium text-gray-500 mb-1">NICHES</p>
          <div className="flex flex-wrap gap-1">
            {audience.niches.slice(0, 2).map((niche) => (
              <span 
                key={niche}
                className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-purple-100 text-purple-800"
              >
                {niche}
              </span>
            ))}
            {audience.niches.length > 2 && (
              <span className="text-xs text-gray-500">
                +{audience.niches.length - 2} more
              </span>
            )}
          </div>
        </div>

        <div className="flex justify-between items-center pt-2 border-t border-gray-100">
          <span className="text-xs text-gray-500">
            {audience.funnelStage} Stage
          </span>
          <div className="flex gap-2 text-xs">
            <span className="text-gray-400">Market: {audience.scores.marketSize}/10</span>
            <span className="text-gray-400">Urgency: {audience.scores.urgency}/10</span>
          </div>
        </div>
      </div>
    </div>
  );
}
