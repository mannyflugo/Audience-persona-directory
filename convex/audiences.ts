import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const list = query({
  args: {
    platform: v.optional(v.string()),
    niche: v.optional(v.string()),
    funnelStage: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    let audiences = await ctx.db.query("audiences").collect();

    // Apply filters
    if (args.platform) {
      audiences = audiences.filter(a => a.platforms.includes(args.platform!));
    }
    if (args.niche) {
      audiences = audiences.filter(a => a.niches.includes(args.niche!));
    }
    if (args.funnelStage) {
      audiences = audiences.filter(a => a.funnelStage === args.funnelStage);
    }

    return audiences;
  },
});

export const getBySlug = query({
  args: { slug: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("audiences")
      .withIndex("by_slug", (q) => q.eq("slug", args.slug))
      .unique();
  },
});

export const getUseCases = query({
  args: { audienceId: v.id("audiences") },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("useCases")
      .withIndex("by_audience", (q) => q.eq("audienceId", args.audienceId))
      .collect();
  },
});

export const getExamples = query({
  args: { audienceId: v.id("audiences") },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("examples")
      .withIndex("by_audience", (q) => q.eq("audienceId", args.audienceId))
      .collect();
  },
});

export const getTaxonomies = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("taxonomies").collect();
  },
});
