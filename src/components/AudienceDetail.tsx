import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useState } from "react";
import { CopyButton } from "./CopyButton";
import { toast } from "sonner";

interface AudienceDetailProps {
  slug: string;
  onBack: () => void;
}

export function AudienceDetail({ slug, onBack }: AudienceDetailProps) {
  const audience = useQuery(api.audiences.getBySlug, { slug });
  const useCases = useQuery(api.audiences.getUseCases, 
    audience ? { audienceId: audience._id } : "skip"
  );
  const examples = useQuery(api.audiences.getExamples, 
    audience ? { audienceId: audience._id } : "skip"
  );

  const [activeSection, setActiveSection] = useState<string>("overview");

  if (audience === undefined) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (audience === null) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Audience Not Found</h2>
          <button 
            onClick={onBack}
            className="text-blue-600 hover:text-blue-800"
          >
            ← Back to Directory
          </button>
        </div>
      </div>
    );
  }

  const sections = [
    { id: "overview", label: "Overview" },
    { id: "messaging", label: "Messaging" },
    { id: "targeting", label: "Targeting" },
    { id: "creative", label: "Creative" },
    { id: "offers", label: "Offers" },
    { id: "usecases", label: "Use Cases" },
    { id: "examples", label: "Examples" },
  ];

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    toast.success(`${type} copied to clipboard!`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <button 
            onClick={onBack}
            className="text-blue-600 hover:text-blue-800 mb-4 flex items-center gap-2"
          >
            ← Back to Directory
          </button>
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{audience.name}</h1>
              <p className="text-xl text-gray-600 mt-2">{audience.oneLiner}</p>
              <p className="text-gray-700 mt-3 max-w-3xl">{audience.shortDescription}</p>
            </div>
            <div className="flex gap-4 text-sm">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{audience.scores.marketSize}</div>
                <div className="text-gray-500">Market Size</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-red-600">{audience.scores.urgency}</div>
                <div className="text-gray-500">Urgency</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">{audience.scores.targetability}</div>
                <div className="text-gray-500">Targetability</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">{audience.scores.competition}</div>
                <div className="text-gray-500">Competition</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Navigation */}
          <nav className="w-64 flex-shrink-0">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <ul className="space-y-2">
                {sections.map((section) => (
                  <li key={section.id}>
                    <button
                      onClick={() => setActiveSection(section.id)}
                      className={`w-full text-left px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                        activeSection === section.id
                          ? "bg-blue-100 text-blue-700"
                          : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                      }`}
                    >
                      {section.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          {/* Content */}
          <div className="flex-1">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              {activeSection === "overview" && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Platforms & Niches</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm font-medium text-gray-500 mb-2">PLATFORMS</p>
                        <div className="flex flex-wrap gap-2">
                          {audience.platforms.map((platform) => (
                            <span key={platform} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                              {platform}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-500 mb-2">NICHES</p>
                        <div className="flex flex-wrap gap-2">
                          {audience.niches.map((niche) => (
                            <span key={niche} className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm">
                              {niche}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Core Pains & Desired Outcomes</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm font-medium text-gray-500 mb-2">CORE PAINS</p>
                        <ul className="space-y-1">
                          {audience.corePains.map((pain, index) => (
                            <li key={index} className="text-sm text-gray-700 flex items-start gap-2">
                              <span className="text-red-500 mt-1">•</span>
                              {pain}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-500 mb-2">DESIRED OUTCOMES</p>
                        <ul className="space-y-1">
                          {audience.desiredOutcomes.map((outcome, index) => (
                            <li key={index} className="text-sm text-gray-700 flex items-start gap-2">
                              <span className="text-green-500 mt-1">•</span>
                              {outcome}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Voice of Customer</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm font-medium text-gray-500 mb-2">KEYWORDS</p>
                        <div className="flex flex-wrap gap-2">
                          {audience.voiceOfCustomer.keywords.map((keyword, index) => (
                            <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-sm flex items-center gap-1">
                              {keyword}
                              <CopyButton 
                                text={keyword} 
                                onCopy={() => copyToClipboard(keyword, "Keyword")}
                              />
                            </span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-500 mb-2">BUYER PHRASES</p>
                        <ul className="space-y-2">
                          {audience.voiceOfCustomer.buyerPhrases.map((phrase, index) => (
                            <li key={index} className="text-sm text-gray-700 flex items-start justify-between gap-2">
                              <span>"{phrase}"</span>
                              <CopyButton 
                                text={phrase} 
                                onCopy={() => copyToClipboard(phrase, "Phrase")}
                              />
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeSection === "messaging" && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Hooks</h3>
                    <div className="space-y-3">
                      {audience.messaging.hooks.map((hook, index) => (
                        <div key={index} className="flex items-start justify-between gap-4 p-3 bg-gray-50 rounded-lg">
                          <span className="text-gray-900">{hook}</span>
                          <CopyButton 
                            text={hook} 
                            onCopy={() => copyToClipboard(hook, "Hook")}
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Angles</h3>
                    <div className="flex flex-wrap gap-2">
                      {audience.messaging.angles.map((angle, index) => (
                        <span key={index} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm flex items-center gap-2">
                          {angle}
                          <CopyButton 
                            text={angle} 
                            onCopy={() => copyToClipboard(angle, "Angle")}
                          />
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Promise Line</h3>
                    <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg flex items-center justify-between">
                      <span className="text-lg font-medium text-gray-900">{audience.messaging.promiseLine}</span>
                      <CopyButton 
                        text={audience.messaging.promiseLine} 
                        onCopy={() => copyToClipboard(audience.messaging.promiseLine, "Promise line")}
                      />
                    </div>
                  </div>
                </div>
              )}

              {activeSection === "targeting" && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Meta Keywords</h3>
                    <div className="flex flex-wrap gap-2">
                      {audience.targetingHints.metaKeywords.map((keyword, index) => (
                        <span key={index} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm flex items-center gap-2">
                          {keyword}
                          <CopyButton 
                            text={keyword} 
                            onCopy={() => copyToClipboard(keyword, "Meta keyword")}
                          />
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">TikTok Interests</h3>
                    <div className="flex flex-wrap gap-2">
                      {audience.targetingHints.tiktokInterests.map((interest, index) => (
                        <span key={index} className="px-3 py-1 bg-pink-100 text-pink-800 rounded-full text-sm flex items-center gap-2">
                          {interest}
                          <CopyButton 
                            text={interest} 
                            onCopy={() => copyToClipboard(interest, "TikTok interest")}
                          />
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Pinterest Keywords</h3>
                    <div className="flex flex-wrap gap-2">
                      {audience.targetingHints.pinterestKeywords.map((keyword, index) => (
                        <span key={index} className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm flex items-center gap-2">
                          {keyword}
                          <CopyButton 
                            text={keyword} 
                            onCopy={() => copyToClipboard(keyword, "Pinterest keyword")}
                          />
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeSection === "creative" && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Visual Style</h3>
                    <ul className="space-y-2">
                      {audience.creativeCues.visualStyle.map((style, index) => (
                        <li key={index} className="text-sm text-gray-700 flex items-start gap-2">
                          <span className="text-blue-500 mt-1">•</span>
                          {style}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Ad Formats</h3>
                    <div className="flex flex-wrap gap-2">
                      {audience.creativeCues.adFormats.map((format, index) => (
                        <span key={index} className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                          {format}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Shot Ideas</h3>
                    <ul className="space-y-2">
                      {audience.creativeCues.shotIdeas.map((idea, index) => (
                        <li key={index} className="text-sm text-gray-700 flex items-start justify-between gap-4">
                          <span className="flex items-start gap-2">
                            <span className="text-purple-500 mt-1">•</span>
                            {idea}
                          </span>
                          <CopyButton 
                            text={idea} 
                            onCopy={() => copyToClipboard(idea, "Shot idea")}
                          />
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {activeSection === "offers" && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Product Types</h3>
                    <div className="flex flex-wrap gap-2">
                      {audience.offerFit.productTypes.map((type, index) => (
                        <span key={index} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                          {type}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Bundle Ideas</h3>
                    <ul className="space-y-2">
                      {audience.offerFit.bundles.map((bundle, index) => (
                        <li key={index} className="text-sm text-gray-700 flex items-start gap-2">
                          <span className="text-green-500 mt-1">•</span>
                          {bundle}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Lead Magnets</h3>
                    <ul className="space-y-2">
                      {audience.offerFit.leadMagnets.map((magnet, index) => (
                        <li key={index} className="text-sm text-gray-700 flex items-start justify-between gap-4">
                          <span className="flex items-start gap-2">
                            <span className="text-purple-500 mt-1">•</span>
                            {magnet}
                          </span>
                          <CopyButton 
                            text={magnet} 
                            onCopy={() => copyToClipboard(magnet, "Lead magnet")}
                          />
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Proof & Objections</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm font-medium text-gray-500 mb-2">REVIEW SNIPPETS</p>
                        <ul className="space-y-2">
                          {audience.proofCues.reviewSnippets.map((snippet, index) => (
                            <li key={index} className="text-sm text-gray-700 flex items-start justify-between gap-2">
                              <span>"{snippet}"</span>
                              <CopyButton 
                                text={snippet} 
                                onCopy={() => copyToClipboard(snippet, "Review snippet")}
                              />
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-500 mb-2">OBJECTIONS ANSWERED</p>
                        <ul className="space-y-2">
                          {audience.proofCues.objectionsAnswered.map((objection, index) => (
                            <li key={index} className="text-sm text-gray-700 flex items-start justify-between gap-2">
                              <span>"{objection}"</span>
                              <CopyButton 
                                text={objection} 
                                onCopy={() => copyToClipboard(objection, "Objection answer")}
                              />
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeSection === "usecases" && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-gray-900">Use Cases & Playbooks</h3>
                  {useCases && useCases.length > 0 ? (
                    <div className="space-y-4">
                      {useCases.map((useCase) => (
                        <div key={useCase._id} className="border border-gray-200 rounded-lg p-4">
                          <h4 className="font-semibold text-gray-900 mb-3">{useCase.title}</h4>
                          <div className="space-y-3">
                            <div>
                              <p className="text-sm font-medium text-gray-500 mb-2">STEPS</p>
                              <ol className="space-y-1">
                                {useCase.steps.map((step, index) => (
                                  <li key={index} className="text-sm text-gray-700 flex items-start gap-2">
                                    <span className="text-blue-500 font-medium">{index + 1}.</span>
                                    {step}
                                  </li>
                                ))}
                              </ol>
                            </div>
                            <div>
                              <p className="text-sm font-medium text-gray-500 mb-2">KEY METRICS</p>
                              <ul className="space-y-1">
                                {useCase.kpis.map((kpi, index) => (
                                  <li key={index} className="text-sm text-gray-700 flex items-start gap-2">
                                    <span className="text-green-500 mt-1">•</span>
                                    {kpi}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500">No use cases available for this audience yet.</p>
                  )}
                </div>
              )}

              {activeSection === "examples" && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-gray-900">Examples & Swipe File</h3>
                  {examples && examples.length > 0 ? (
                    <div className="space-y-4">
                      {examples.map((example) => (
                        <div key={example._id} className="border border-gray-200 rounded-lg p-4">
                          <div className="flex justify-between items-start mb-3">
                            <h4 className="font-semibold text-gray-900">{example.headline}</h4>
                            <div className="flex gap-2">
                              <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">
                                {example.platform}
                              </span>
                              <span className="px-2 py-1 bg-purple-100 text-purple-800 rounded text-xs">
                                {example.type}
                              </span>
                            </div>
                          </div>
                          <div className="space-y-3">
                            <div>
                              <p className="text-sm font-medium text-gray-500 mb-2">BODY COPY</p>
                              <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded">
                                {example.bodyCopy}
                              </p>
                              <CopyButton 
                                text={`${example.headline}\n\n${example.bodyCopy}`} 
                                onCopy={() => copyToClipboard(`${example.headline}\n\n${example.bodyCopy}`, "Ad copy")}
                                className="mt-2"
                              />
                            </div>
                            <div>
                              <p className="text-sm font-medium text-gray-500 mb-2">WHY IT WORKS</p>
                              <ul className="space-y-1">
                                {example.whyItWorks.map((reason, index) => (
                                  <li key={index} className="text-sm text-gray-700 flex items-start gap-2">
                                    <span className="text-green-500 mt-1">•</span>
                                    {reason}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500">No examples available for this audience yet.</p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
