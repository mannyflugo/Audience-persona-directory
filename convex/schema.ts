import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/auth/server";

const applicationTables = {
  audiences: defineTable({
    slug: v.string(),
    name: v.string(),
    oneLiner: v.string(),
    shortDescription: v.string(),
    platforms: v.array(v.string()),
    niches: v.array(v.string()),
    funnelStage: v.string(),
    buyingMotives: v.array(v.string()),
    corePains: v.array(v.string()),
    desiredOutcomes: v.array(v.string()),
    voiceOfCustomer: v.object({
      keywords: v.array(v.string()),
      buyerPhrases: v.array(v.string()),
    }),
    messaging: v.object({
      hooks: v.array(v.string()),
      angles: v.array(v.string()),
      promiseLine: v.string(),
    }),
    creativeCues: v.object({
      visualStyle: v.array(v.string()),
      adFormats: v.array(v.string()),
      shotIdeas: v.array(v.string()),
    }),
    targetingHints: v.object({
      metaKeywords: v.array(v.string()),
      tiktokInterests: v.array(v.string()),
      pinterestKeywords: v.array(v.string()),
    }),
    offerFit: v.object({
      productTypes: v.array(v.string()),
      bundles: v.array(v.string()),
      leadMagnets: v.array(v.string()),
    }),
    proofCues: v.object({
      reviewSnippets: v.array(v.string()),
      objectionsAnswered: v.array(v.string()),
    }),
    scores: v.object({
      marketSize: v.number(),
      urgency: v.number(),
      targetability: v.number(),
      competition: v.number(),
    }),
    tags: v.array(v.string()),
    status: v.string(),
  })
    .index("by_slug", ["slug"])
    .index("by_platforms", ["platforms"])
    .index("by_niches", ["niches"])
    .index("by_status", ["status"]),

  useCases: defineTable({
    audienceId: v.id("audiences"),
    title: v.string(),
    steps: v.array(v.string()),
    kpis: v.array(v.string()),
  }).index("by_audience", ["audienceId"]),

  examples: defineTable({
    audienceId: v.id("audiences"),
    type: v.string(), // ad, listing, email
    platform: v.string(),
    headline: v.string(),
    bodyCopy: v.string(),
    whyItWorks: v.array(v.string()),
  }).index("by_audience", ["audienceId"]),

  taxonomies: defineTable({
    key: v.string(), // platform, niche, stage, motive
    values: v.array(v.string()),
  }).index("by_key", ["key"]),
};

export default defineSchema({
  ...authTables,
  ...applicationTables,
});
