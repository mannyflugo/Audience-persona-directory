import { mutation } from "./_generated/server";
import { v } from "convex/values";

export const seedData = mutation({
  args: {},
  handler: async (ctx) => {
    // Clear existing data
    const existingAudiences = await ctx.db.query("audiences").collect();
    for (const audience of existingAudiences) {
      await ctx.db.delete(audience._id);
    }

    // Seed taxonomies
    await ctx.db.insert("taxonomies", {
      key: "platform",
      values: ["Facebook", "Instagram", "TikTok", "Pinterest", "YouTube", "LinkedIn", "Twitter", "Google Ads"],
    });

    await ctx.db.insert("taxonomies", {
      key: "niche",
      values: ["Fitness", "Beauty", "Tech", "Finance", "Education", "Food", "Travel", "Fashion", "Home", "Parenting"],
    });

    await ctx.db.insert("taxonomies", {
      key: "funnelStage",
      values: ["Awareness", "Consideration", "Decision", "Retention"],
    });

    // Seed 10 audience personas
    const audiences = [
      {
        slug: "busy-working-moms",
        name: "Busy Working Moms",
        oneLiner: "Time-starved mothers juggling career and family",
        shortDescription: "Professional women aged 28-42 who struggle to balance demanding careers with raising children, constantly seeking efficiency and convenience solutions.",
        platforms: ["Facebook", "Instagram", "Pinterest"],
        niches: ["Parenting", "Food", "Home"],
        funnelStage: "Consideration",
        buyingMotives: ["Save time", "Reduce stress", "Be a better mom"],
        corePains: ["Never enough time", "Mom guilt", "Exhaustion", "Meal planning stress"],
        desiredOutcomes: ["More family time", "Organized home", "Healthy meals", "Work-life balance"],
        voiceOfCustomer: {
          keywords: ["quick", "easy", "healthy", "family-friendly", "time-saving"],
          buyerPhrases: ["I don't have time to cook", "Need something quick for dinner", "Feeling overwhelmed", "Want to be present for my kids"],
        },
        messaging: {
          hooks: ["Finally, dinner solved in 15 minutes", "The working mom's secret weapon", "Stop feeling guilty about takeout"],
          angles: ["Time-saving", "Health-conscious", "Family-first"],
          promiseLine: "Reclaim your evenings without sacrificing nutrition",
        },
        creativeCues: {
          visualStyle: ["Clean kitchen scenes", "Happy families eating", "Before/after time comparisons"],
          adFormats: ["Carousel recipes", "Video tutorials", "User testimonials"],
          shotIdeas: ["Mom cooking while kids play nearby", "Family dinner table", "Meal prep containers"],
        },
        targetingHints: {
          metaKeywords: ["working mothers", "meal planning", "family recipes", "time management"],
          tiktokInterests: ["parenting", "meal prep", "working mom life"],
          pinterestKeywords: ["quick dinner ideas", "family meals", "meal planning"],
        },
        offerFit: {
          productTypes: ["Meal kits", "Kitchen appliances", "Meal planning apps"],
          bundles: ["Starter meal kit + recipe book", "Time-saving kitchen bundle"],
          leadMagnets: ["15-minute meal planner", "Working mom's survival guide"],
        },
        proofCues: {
          reviewSnippets: ["Saved me 2 hours every week!", "My kids actually eat these meals", "Finally found something that works"],
          objectionsAnswered: ["Yes, even picky eaters love these", "Takes less time than ordering takeout", "Ingredients are simple and healthy"],
        },
        scores: {
          marketSize: 8,
          urgency: 9,
          targetability: 7,
          competition: 6,
        },
        tags: ["high-intent", "evergreen", "scalable"],
        status: "active",
      },
      {
        slug: "fitness-beginners",
        name: "Fitness Beginners",
        oneLiner: "People starting their fitness journey who feel intimidated",
        shortDescription: "Adults aged 25-45 who want to get in shape but feel overwhelmed by gym culture and don't know where to start.",
        platforms: ["Instagram", "TikTok", "YouTube"],
        niches: ["Fitness", "Health"],
        funnelStage: "Awareness",
        buyingMotives: ["Look better", "Feel confident", "Improve health"],
        corePains: ["Gym intimidation", "Don't know proper form", "Lack of motivation", "Previous failed attempts"],
        desiredOutcomes: ["Build confidence", "Establish routine", "See visible results", "Feel stronger"],
        voiceOfCustomer: {
          keywords: ["beginner-friendly", "at-home", "simple", "no equipment", "easy to follow"],
          buyerPhrases: ["I'm too out of shape for the gym", "Don't know where to start", "Tried everything before", "Need something simple"],
        },
        messaging: {
          hooks: ["No gym? No problem. Start here.", "From couch to confident in 30 days", "The workout that doesn't feel like work"],
          angles: ["Beginner-friendly", "At-home convenience", "Body positivity"],
          promiseLine: "Build the body you want from the comfort of home",
        },
        creativeCues: {
          visualStyle: ["Real people transformations", "Home workout setups", "Progress celebrations"],
          adFormats: ["Before/after videos", "Exercise demonstrations", "Success stories"],
          shotIdeas: ["Living room workouts", "Beginner doing first push-up", "Celebrating small wins"],
        },
        targetingHints: {
          metaKeywords: ["home workouts", "beginner fitness", "weight loss", "exercise routines"],
          tiktokInterests: ["fitness motivation", "home gym", "workout routines"],
          pinterestKeywords: ["beginner workouts", "fitness for beginners", "home exercise"],
        },
        offerFit: {
          productTypes: ["Workout programs", "Fitness equipment", "Nutrition guides"],
          bundles: ["Beginner workout + meal plan", "Home gym starter kit"],
          leadMagnets: ["7-day beginner workout plan", "Home gym setup guide"],
        },
        proofCues: {
          reviewSnippets: ["Finally something I can stick to!", "Lost 15 lbs in first month", "Gained so much confidence"],
          objectionsAnswered: ["No, you don't need any equipment", "Yes, it works even if you're really out of shape", "Takes just 20 minutes a day"],
        },
        scores: {
          marketSize: 9,
          urgency: 7,
          targetability: 8,
          competition: 8,
        },
        tags: ["high-volume", "evergreen", "scalable"],
        status: "active",
      },
      {
        slug: "small-business-owners",
        name: "Small Business Owners",
        oneLiner: "Entrepreneurs struggling with marketing and growth",
        shortDescription: "Business owners with 1-10 employees who wear multiple hats and need simple, effective marketing solutions to grow their business.",
        platforms: ["LinkedIn", "Facebook", "Google Ads"],
        niches: ["Business", "Marketing", "Finance"],
        funnelStage: "Decision",
        buyingMotives: ["Increase revenue", "Save time", "Compete with bigger companies"],
        corePains: ["Limited marketing budget", "No time for marketing", "Don't know what works", "Wearing too many hats"],
        desiredOutcomes: ["More customers", "Predictable revenue", "Automated systems", "Business growth"],
        voiceOfCustomer: {
          keywords: ["affordable", "simple", "proven", "results-driven", "small business"],
          buyerPhrases: ["Need more customers", "Marketing is confusing", "Don't have time for this", "Need something that actually works"],
        },
        messaging: {
          hooks: ["The marketing system that pays for itself", "How small businesses beat big competitors", "Stop losing customers to your competition"],
          angles: ["ROI-focused", "Time-saving", "David vs Goliath"],
          promiseLine: "Simple marketing that actually brings in customers",
        },
        creativeCues: {
          visualStyle: ["Real business owners", "Revenue dashboards", "Customer testimonials"],
          adFormats: ["Case study videos", "ROI calculators", "Webinar previews"],
          shotIdeas: ["Business owner at work", "Customer walking into store", "Revenue growth charts"],
        },
        targetingHints: {
          metaKeywords: ["small business marketing", "local business", "entrepreneur", "business growth"],
          tiktokInterests: ["small business", "entrepreneurship", "marketing tips"],
          pinterestKeywords: ["business marketing", "small business tips", "entrepreneur advice"],
        },
        offerFit: {
          productTypes: ["Marketing software", "Consulting services", "Course programs"],
          bundles: ["Marketing toolkit + training", "Done-for-you marketing package"],
          leadMagnets: ["Small business marketing checklist", "Customer acquisition calculator"],
        },
        proofCues: {
          reviewSnippets: ["Doubled my revenue in 6 months", "Finally have a system that works", "Best investment I've made"],
          objectionsAnswered: ["Works for any type of business", "No, you don't need a big budget", "Results start showing in 30 days"],
        },
        scores: {
          marketSize: 7,
          urgency: 8,
          targetability: 9,
          competition: 7,
        },
        tags: ["high-value", "b2b", "scalable"],
        status: "active",
      },
      {
        slug: "skincare-enthusiasts",
        name: "Skincare Enthusiasts",
        oneLiner: "Beauty lovers obsessed with achieving perfect skin",
        shortDescription: "Women aged 20-35 who are passionate about skincare, follow beauty influencers, and are willing to invest in high-quality products for their routine.",
        platforms: ["Instagram", "TikTok", "Pinterest"],
        niches: ["Beauty", "Skincare", "Wellness"],
        funnelStage: "Consideration",
        buyingMotives: ["Perfect skin", "Anti-aging", "Self-care ritual"],
        corePains: ["Acne breakouts", "Aging concerns", "Product overwhelm", "Expensive trial and error"],
        desiredOutcomes: ["Clear glowing skin", "Simplified routine", "Confidence boost", "Age gracefully"],
        voiceOfCustomer: {
          keywords: ["clean beauty", "natural ingredients", "dermatologist-approved", "sensitive skin", "anti-aging"],
          buyerPhrases: ["My skin is so sensitive", "Looking for something natural", "Want that glow", "Need anti-aging that works"],
        },
        messaging: {
          hooks: ["The glow-up your skin has been waiting for", "Dermatologists don't want you to know this", "From breakouts to breakthrough"],
          angles: ["Clean beauty", "Science-backed", "Transformation"],
          promiseLine: "Unlock your skin's natural radiance in 30 days",
        },
        creativeCues: {
          visualStyle: ["Close-up skin shots", "Before/after transformations", "Aesthetic flat lays"],
          adFormats: ["Skincare routines", "Ingredient education", "User testimonials"],
          shotIdeas: ["Morning skincare routine", "Glowing skin close-ups", "Product application demos"],
        },
        targetingHints: {
          metaKeywords: ["skincare routine", "clean beauty", "anti-aging", "sensitive skin"],
          tiktokInterests: ["skincare", "beauty routine", "clean beauty"],
          pinterestKeywords: ["skincare tips", "beauty routine", "glowing skin"],
        },
        offerFit: {
          productTypes: ["Serums", "Moisturizers", "Skincare sets", "Tools"],
          bundles: ["Complete routine kit", "Anti-aging system"],
          leadMagnets: ["Skin type quiz", "Skincare routine guide"],
        },
        proofCues: {
          reviewSnippets: ["My skin has never looked better!", "Finally found my holy grail", "People keep asking what I use"],
          objectionsAnswered: ["Safe for sensitive skin", "Results visible in 2 weeks", "Worth every penny"],
        },
        scores: {
          marketSize: 8,
          urgency: 6,
          targetability: 9,
          competition: 9,
        },
        tags: ["high-engagement", "visual", "premium"],
        status: "active",
      },
      {
        slug: "new-pet-parents",
        name: "New Pet Parents",
        oneLiner: "First-time pet owners feeling overwhelmed and anxious",
        shortDescription: "Adults who recently adopted their first pet and are anxious about providing proper care, training, and creating a happy home for their new companion.",
        platforms: ["Facebook", "Instagram", "YouTube"],
        niches: ["Pets", "Home", "Lifestyle"],
        funnelStage: "Awareness",
        buyingMotives: ["Be a good pet parent", "Keep pet healthy", "Avoid mistakes"],
        corePains: ["Don't know what's normal", "Worried about pet's health", "Training struggles", "Overwhelming advice"],
        desiredOutcomes: ["Confident pet care", "Well-behaved pet", "Strong bond", "Happy healthy pet"],
        voiceOfCustomer: {
          keywords: ["first-time", "beginner", "puppy", "kitten", "training", "vet-approved"],
          buyerPhrases: ["Is this normal?", "Don't want to mess this up", "Need help with training", "Want the best for my pet"],
        },
        messaging: {
          hooks: ["Everything you need for your first pet", "The new pet parent survival guide", "From nervous to confident in 30 days"],
          angles: ["Expert guidance", "Peace of mind", "Bonding"],
          promiseLine: "Become the pet parent you always wanted to be",
        },
        creativeCues: {
          visualStyle: ["Happy pets with owners", "Training success moments", "Cozy home scenes"],
          adFormats: ["Training videos", "Product demonstrations", "Expert interviews"],
          shotIdeas: ["Puppy training session", "Pet and owner bonding", "Well-organized pet supplies"],
        },
        targetingHints: {
          metaKeywords: ["new pet owner", "puppy training", "pet care", "first-time dog owner"],
          tiktokInterests: ["pet training", "new pet parent", "puppy care"],
          pinterestKeywords: ["pet care tips", "puppy training", "new dog owner"],
        },
        offerFit: {
          productTypes: ["Training courses", "Pet supplies", "Care guides"],
          bundles: ["New pet starter kit", "Training + supplies bundle"],
          leadMagnets: ["New pet checklist", "First week survival guide"],
        },
        proofCues: {
          reviewSnippets: ["Saved me so much stress!", "My puppy is so well-behaved now", "Wish I had this from day one"],
          objectionsAnswered: ["Works for any breed", "No prior experience needed", "Vet-approved methods"],
        },
        scores: {
          marketSize: 6,
          urgency: 8,
          targetability: 7,
          competition: 5,
        },
        tags: ["emotional", "seasonal", "niche"],
        status: "active",
      },
      {
        slug: "remote-workers",
        name: "Remote Workers",
        oneLiner: "Professionals working from home struggling with productivity",
        shortDescription: "Knowledge workers who transitioned to remote work and are struggling with distractions, work-life balance, and maintaining productivity outside an office environment.",
        platforms: ["LinkedIn", "Twitter", "YouTube"],
        niches: ["Productivity", "Tech", "Workspace"],
        funnelStage: "Consideration",
        buyingMotives: ["Increase productivity", "Better work-life balance", "Career advancement"],
        corePains: ["Home distractions", "Isolation", "Blurred boundaries", "Zoom fatigue"],
        desiredOutcomes: ["Focused work time", "Professional setup", "Better communication", "Career growth"],
        voiceOfCustomer: {
          keywords: ["productivity", "focus", "home office", "remote work", "work-life balance"],
          buyerPhrases: ["Can't focus at home", "Need better setup", "Missing office environment", "Want to be more productive"],
        },
        messaging: {
          hooks: ["Transform your home into a productivity powerhouse", "The remote work setup that changed everything", "Stop letting distractions kill your career"],
          angles: ["Productivity optimization", "Professional development", "Work-life balance"],
          promiseLine: "Master remote work and accelerate your career",
        },
        creativeCues: {
          visualStyle: ["Clean home offices", "Productivity dashboards", "Professional video calls"],
          adFormats: ["Setup tours", "Productivity tips", "Success stories"],
          shotIdeas: ["Organized home office", "Focused work session", "Video call setup"],
        },
        targetingHints: {
          metaKeywords: ["remote work", "home office", "productivity", "work from home"],
          tiktokInterests: ["remote work", "productivity", "home office setup"],
          pinterestKeywords: ["home office ideas", "productivity tips", "remote work setup"],
        },
        offerFit: {
          productTypes: ["Office furniture", "Productivity software", "Courses"],
          bundles: ["Complete home office setup", "Productivity toolkit"],
          leadMagnets: ["Remote work productivity guide", "Home office setup checklist"],
        },
        proofCues: {
          reviewSnippets: ["Doubled my productivity!", "Finally have work-life balance", "Best investment for my career"],
          objectionsAnswered: ["Works in any space", "No technical skills needed", "ROI in first month"],
        },
        scores: {
          marketSize: 8,
          urgency: 7,
          targetability: 8,
          competition: 6,
        },
        tags: ["trending", "b2b", "scalable"],
        status: "active",
      },
      {
        slug: "college-students",
        name: "College Students",
        oneLiner: "Students stressed about grades, money, and future career",
        shortDescription: "University students aged 18-24 who are overwhelmed by academic pressure, financial constraints, and uncertainty about their future career prospects.",
        platforms: ["TikTok", "Instagram", "YouTube"],
        niches: ["Education", "Finance", "Career"],
        funnelStage: "Awareness",
        buyingMotives: ["Better grades", "Save money", "Secure future"],
        corePains: ["Academic stress", "Financial pressure", "Career uncertainty", "Time management"],
        desiredOutcomes: ["Good grades", "Financial stability", "Clear career path", "Less stress"],
        voiceOfCustomer: {
          keywords: ["affordable", "student discount", "study tips", "career advice", "budget-friendly"],
          buyerPhrases: ["Broke college student", "Need better grades", "Worried about future", "Don't know what to do after graduation"],
        },
        messaging: {
          hooks: ["The study method that guarantees better grades", "How broke students build wealth", "Land your dream job before graduation"],
          angles: ["Academic success", "Financial literacy", "Career preparation"],
          promiseLine: "Graduate with confidence, not just a degree",
        },
        creativeCues: {
          visualStyle: ["Study sessions", "Campus life", "Success celebrations"],
          adFormats: ["Study tips", "Success stories", "Day-in-the-life"],
          shotIdeas: ["Library study session", "Dorm room setup", "Graduation celebration"],
        },
        targetingHints: {
          metaKeywords: ["college student", "study tips", "student life", "career advice"],
          tiktokInterests: ["college life", "study tips", "student hacks"],
          pinterestKeywords: ["study tips", "college advice", "student life"],
        },
        offerFit: {
          productTypes: ["Study guides", "Productivity apps", "Career courses"],
          bundles: ["Study success kit", "Career prep bundle"],
          leadMagnets: ["Study schedule template", "Resume builder guide"],
        },
        proofCues: {
          reviewSnippets: ["Raised my GPA by 1.2 points!", "Finally feel prepared for my career", "Saved me hundreds of hours"],
          objectionsAnswered: ["Works for any major", "Affordable for students", "Results in one semester"],
        },
        scores: {
          marketSize: 7,
          urgency: 6,
          targetability: 9,
          competition: 7,
        },
        tags: ["young-demographic", "price-sensitive", "seasonal"],
        status: "active",
      },
      {
        slug: "retirement-planners",
        name: "Retirement Planners",
        oneLiner: "Mid-career professionals worried about retirement savings",
        shortDescription: "Working professionals aged 40-55 who realize they're behind on retirement savings and are anxious about having enough money to retire comfortably.",
        platforms: ["Facebook", "LinkedIn", "Google Ads"],
        niches: ["Finance", "Investment", "Planning"],
        funnelStage: "Decision",
        buyingMotives: ["Financial security", "Catch up on savings", "Peace of mind"],
        corePains: ["Behind on savings", "Market volatility fears", "Complex financial advice", "Running out of time"],
        desiredOutcomes: ["Comfortable retirement", "Financial confidence", "Clear plan", "Catch-up strategy"],
        voiceOfCustomer: {
          keywords: ["retirement planning", "catch-up", "financial security", "investment strategy", "401k"],
          buyerPhrases: ["Am I behind on retirement?", "Need to catch up", "Don't understand investing", "Worried about the future"],
        },
        messaging: {
          hooks: ["It's not too late to secure your retirement", "The catch-up strategy that works", "Retire with confidence, not regret"],
          angles: ["Catch-up opportunity", "Expert guidance", "Peace of mind"],
          promiseLine: "Turn retirement anxiety into retirement confidence",
        },
        creativeCues: {
          visualStyle: ["Happy retirees", "Financial charts", "Planning sessions"],
          adFormats: ["Educational content", "Success stories", "Calculator tools"],
          shotIdeas: ["Couple planning finances", "Retirement lifestyle", "Financial advisor meeting"],
        },
        targetingHints: {
          metaKeywords: ["retirement planning", "401k", "financial advisor", "investment planning"],
          tiktokInterests: ["financial planning", "retirement advice", "investment tips"],
          pinterestKeywords: ["retirement planning", "financial tips", "investment advice"],
        },
        offerFit: {
          productTypes: ["Financial planning services", "Investment courses", "Retirement calculators"],
          bundles: ["Complete retirement plan", "Investment + planning package"],
          leadMagnets: ["Retirement readiness quiz", "Catch-up savings calculator"],
        },
        proofCues: {
          reviewSnippets: ["Finally have a clear plan!", "Increased my savings by 40%", "Feel confident about retirement now"],
          objectionsAnswered: ["Not too late to start", "Personalized to your situation", "No minimum investment required"],
        },
        scores: {
          marketSize: 6,
          urgency: 9,
          targetability: 8,
          competition: 8,
        },
        tags: ["high-value", "urgent", "financial"],
        status: "active",
      },
      {
        slug: "food-bloggers",
        name: "Food Bloggers",
        oneLiner: "Content creators struggling to monetize their food passion",
        shortDescription: "Food enthusiasts who started blogs or social accounts sharing recipes but struggle to turn their passion into a profitable business.",
        platforms: ["Instagram", "Pinterest", "YouTube"],
        niches: ["Food", "Content Creation", "Business"],
        funnelStage: "Consideration",
        buyingMotives: ["Monetize passion", "Grow audience", "Create sustainable income"],
        corePains: ["Low engagement", "No monetization strategy", "Content burnout", "Algorithm changes"],
        desiredOutcomes: ["Profitable blog", "Engaged community", "Brand partnerships", "Passive income"],
        voiceOfCustomer: {
          keywords: ["food blogger", "recipe creator", "monetization", "brand partnerships", "food photography"],
          buyerPhrases: ["How do I make money blogging?", "Need more followers", "Want brand deals", "Struggling with engagement"],
        },
        messaging: {
          hooks: ["Turn your food passion into profit", "The food blogger's monetization blueprint", "From hobby to full-time income"],
          angles: ["Monetization strategy", "Audience growth", "Professional development"],
          promiseLine: "Transform your food blog into a thriving business",
        },
        creativeCues: {
          visualStyle: ["Beautiful food photography", "Behind-the-scenes content", "Success metrics"],
          adFormats: ["Recipe videos", "Photography tips", "Income reports"],
          shotIdeas: ["Food styling session", "Blog analytics dashboard", "Brand collaboration"],
        },
        targetingHints: {
          metaKeywords: ["food blogger", "recipe creator", "food photography", "blog monetization"],
          tiktokInterests: ["food blogging", "recipe creation", "food photography"],
          pinterestKeywords: ["food blogging tips", "recipe photography", "blog monetization"],
        },
        offerFit: {
          productTypes: ["Courses", "Photography equipment", "Monetization tools"],
          bundles: ["Food blogger starter kit", "Photography + monetization course"],
          leadMagnets: ["Food photography guide", "Monetization checklist"],
        },
        proofCues: {
          reviewSnippets: ["Tripled my blog income!", "Finally got my first brand deal", "My photos look professional now"],
          objectionsAnswered: ["Works for any niche", "No huge following needed", "Results in 90 days"],
        },
        scores: {
          marketSize: 5,
          urgency: 6,
          targetability: 8,
          competition: 6,
        },
        tags: ["creator-economy", "visual", "niche"],
        status: "active",
      },
      {
        slug: "plant-parents",
        name: "Plant Parents",
        oneLiner: "Indoor plant enthusiasts who keep killing their plants",
        shortDescription: "Adults who love the idea of having plants but struggle to keep them alive, often feeling frustrated and guilty about their 'black thumb'.",
        platforms: ["Instagram", "TikTok", "Pinterest"],
        niches: ["Home", "Lifestyle", "Wellness"],
        funnelStage: "Awareness",
        buyingMotives: ["Keep plants alive", "Create beautiful space", "Connect with nature"],
        corePains: ["Plants keep dying", "Don't know plant needs", "Overwatering/underwatering", "Pest problems"],
        desiredOutcomes: ["Thriving plant collection", "Green thumb confidence", "Beautiful home", "Stress relief"],
        voiceOfCustomer: {
          keywords: ["plant care", "beginner plants", "low maintenance", "plant parent", "indoor plants"],
          buyerPhrases: ["I kill every plant", "Want plants but scared", "Need easy plants", "How do I not kill this?"],
        },
        messaging: {
          hooks: ["Finally, plants that actually survive", "From plant killer to plant parent", "The foolproof guide to plant care"],
          angles: ["Beginner-friendly", "Low maintenance", "Success guaranteed"],
          promiseLine: "Create the plant paradise you've always dreamed of",
        },
        creativeCues: {
          visualStyle: ["Lush plant collections", "Before/after plant health", "Cozy plant-filled spaces"],
          adFormats: ["Plant care tutorials", "Plant transformations", "Room tours"],
          shotIdeas: ["Thriving plant collection", "Plant care routine", "Beautiful plant corner"],
        },
        targetingHints: {
          metaKeywords: ["indoor plants", "plant care", "houseplants", "plant parent"],
          tiktokInterests: ["plant care", "houseplants", "plant parent"],
          pinterestKeywords: ["plant care tips", "indoor plants", "houseplant care"],
        },
        offerFit: {
          productTypes: ["Plant care guides", "Easy-care plants", "Plant care tools"],
          bundles: ["Beginner plant parent kit", "Plant + care guide bundle"],
          leadMagnets: ["Plant care cheat sheet", "Beginner plant guide"],
        },
        proofCues: {
          reviewSnippets: ["Haven't killed a plant in 6 months!", "My plants are finally thriving", "Wish I found this sooner"],
          objectionsAnswered: ["Works for complete beginners", "Low maintenance options available", "Money-back guarantee"],
        },
        scores: {
          marketSize: 6,
          urgency: 5,
          targetability: 7,
          competition: 4,
        },
        tags: ["lifestyle", "visual", "growing-trend"],
        status: "active",
      },
      {
        slug: "digital-nomads",
        name: "Digital Nomads",
        oneLiner: "Remote workers traveling the world while maintaining careers",
        shortDescription: "Tech-savvy professionals aged 25-40 who work remotely while traveling internationally, seeking tools and services to maintain productivity and manage logistics across time zones.",
        platforms: ["Instagram", "YouTube", "LinkedIn"],
        niches: ["Travel", "Tech", "Lifestyle"],
        funnelStage: "Consideration",
        buyingMotives: ["Location independence", "Adventure", "Work-life integration"],
        corePains: ["Unreliable wifi", "Time zone challenges", "Banking complications", "Visa logistics"],
        desiredOutcomes: ["Seamless work travel", "Strong internet", "Legal compliance", "Community connection"],
        voiceOfCustomer: {
          keywords: ["remote work", "digital nomad", "coworking", "travel gear", "nomad visa"],
          buyerPhrases: ["Need reliable wifi abroad", "How to handle taxes?", "Best cities for nomads", "Looking for community"],
        },
        messaging: {
          hooks: ["Work from anywhere without the stress", "The digital nomad toolkit that actually works", "Travel the world without career sacrifice"],
          angles: ["Freedom lifestyle", "Practical solutions", "Community building"],
          promiseLine: "Live anywhere while building your dream career",
        },
        creativeCues: {
          visualStyle: ["Exotic work locations", "Coworking spaces", "Travel + laptop lifestyle"],
          adFormats: ["Destination guides", "Gear reviews", "Day in the life"],
          shotIdeas: ["Beach cafe working", "Coworking community", "Sunset laptop session"],
        },
        targetingHints: {
          metaKeywords: ["digital nomad", "remote work abroad", "work and travel", "nomad lifestyle"],
          tiktokInterests: ["digital nomad", "remote work", "travel lifestyle"],
          pinterestKeywords: ["digital nomad tips", "remote work travel", "nomad life"],
        },
        offerFit: {
          productTypes: ["Travel gear", "VPN services", "Coworking memberships", "Banking solutions"],
          bundles: ["Nomad starter pack", "Connectivity + security bundle"],
          leadMagnets: ["Digital nomad checklist", "Best nomad destinations guide"],
        },
        proofCues: {
          reviewSnippets: ["Visited 15 countries while growing my career", "Never worry about wifi anymore", "Found my tribe abroad"],
          objectionsAnswered: ["Legal and tax guidance included", "Works in 150+ countries", "Money-back if wifi fails"],
        },
        scores: {
          marketSize: 5,
          urgency: 6,
          targetability: 8,
          competition: 6,
        },
        tags: ["lifestyle", "tech-savvy", "growing-trend"],
        status: "active",
      },
      {
        slug: "new-home-buyers",
        name: "New Home Buyers",
        oneLiner: "First-time buyers overwhelmed by the home purchase process",
        shortDescription: "Adults aged 26-38 navigating their first home purchase, feeling anxious about making the biggest financial decision of their lives while dealing with complex processes.",
        platforms: ["Facebook", "Pinterest", "Google Ads"],
        niches: ["Home", "Finance", "Real Estate"],
        funnelStage: "Decision",
        buyingMotives: ["Build equity", "Stop renting", "Investment security"],
        corePains: ["Confusing process", "Down payment stress", "Fear of bad decision", "Bidding wars"],
        desiredOutcomes: ["Dream home", "Fair deal", "Smooth process", "Financial confidence"],
        voiceOfCustomer: {
          keywords: ["first-time home buyer", "mortgage", "down payment", "home inspection", "real estate"],
          buyerPhrases: ["How much house can I afford?", "Scared of overpaying", "Don't understand the process", "Need a good realtor"],
        },
        messaging: {
          hooks: ["Buy your first home with confidence, not confusion", "The home buying guide that saves you $30k+", "Stop renting, start owning"],
          angles: ["Expert guidance", "Financial education", "Empowerment"],
          promiseLine: "Navigate home buying like a pro, not a first-timer",
        },
        creativeCues: {
          visualStyle: ["Happy homeowners", "House tours", "Key handoff moments"],
          adFormats: ["Process explainers", "Success stories", "Virtual tours"],
          shotIdeas: ["Couple getting keys", "Home inspection walkthrough", "Moving day celebration"],
        },
        targetingHints: {
          metaKeywords: ["first-time home buyer", "home buying process", "mortgage pre-approval", "real estate agent"],
          tiktokInterests: ["home buying", "real estate", "first home"],
          pinterestKeywords: ["home buying tips", "first home checklist", "real estate advice"],
        },
        offerFit: {
          productTypes: ["Real estate courses", "Buyer agent services", "Home inspection"],
          bundles: ["Complete home buying package", "Inspection + appraisal bundle"],
          leadMagnets: ["Home affordability calculator", "First-time buyer checklist"],
        },
        proofCues: {
          reviewSnippets: ["Saved me $25k on negotiations!", "Made the process so much easier", "Wish every first-timer had this"],
          objectionsAnswered: ["Works in any market", "Personalized to your budget", "Free consultation included"],
        },
        scores: {
          marketSize: 7,
          urgency: 9,
          targetability: 8,
          competition: 7,
        },
        tags: ["high-value", "life-event", "urgent"],
        status: "active",
      },
      {
        slug: "eco-conscious-consumers",
        name: "Eco-Conscious Consumers",
        oneLiner: "Environmentally aware shoppers seeking sustainable alternatives",
        shortDescription: "Adults aged 22-45 who prioritize environmental impact in purchasing decisions but struggle to find truly sustainable products that don't compromise on quality or budget.",
        platforms: ["Instagram", "Pinterest", "TikTok"],
        niches: ["Sustainability", "Home", "Lifestyle"],
        funnelStage: "Consideration",
        buyingMotives: ["Reduce environmental impact", "Ethical consumption", "Health conscious"],
        corePains: ["Greenwashing confusion", "Higher prices", "Limited options", "Convenience sacrifice"],
        desiredOutcomes: ["Sustainable lifestyle", "Clear conscience", "Quality products", "Affordable eco options"],
        voiceOfCustomer: {
          keywords: ["sustainable", "eco-friendly", "zero waste", "ethical", "organic", "plastic-free"],
          buyerPhrases: ["Is this really sustainable?", "Want to reduce my footprint", "Looking for plastic-free options", "Need affordable green alternatives"],
        },
        messaging: {
          hooks: ["Go green without breaking the bank", "Sustainable living made simple", "The eco swap that changed everything"],
          angles: ["Accessible sustainability", "Transparency", "Impact focused"],
          promiseLine: "Live sustainably without sacrifice or stress",
        },
        creativeCues: {
          visualStyle: ["Natural aesthetics", "Product transparency", "Impact comparisons"],
          adFormats: ["Product breakdowns", "Swap guides", "Impact metrics"],
          shotIdeas: ["Zero waste routine", "Sustainable unboxing", "Before/after waste reduction"],
        },
        targetingHints: {
          metaKeywords: ["sustainable products", "eco-friendly", "zero waste", "sustainable living"],
          tiktokInterests: ["sustainability", "eco-friendly living", "zero waste"],
          pinterestKeywords: ["sustainable living", "eco-friendly products", "zero waste tips"],
        },
        offerFit: {
          productTypes: ["Reusable products", "Sustainable goods", "Eco subscriptions"],
          bundles: ["Zero waste starter kit", "Sustainable home bundle"],
          leadMagnets: ["Easy eco swaps guide", "Plastic-free checklist"],
        },
        proofCues: {
          reviewSnippets: ["Reduced my waste by 70%!", "Quality is actually better", "Finally affordable sustainability"],
          objectionsAnswered: ["Cost-effective long-term", "No quality compromise", "Transparent supply chain"],
        },
        scores: {
          marketSize: 7,
          urgency: 6,
          targetability: 8,
          competition: 6,
        },
        tags: ["values-driven", "growing-trend", "premium"],
        status: "active",
      },
      {
        slug: "freelance-creatives",
        name: "Freelance Creatives",
        oneLiner: "Designers and artists struggling with inconsistent income",
        shortDescription: "Creative professionals aged 24-40 who freelance in design, photography, or art but struggle with inconsistent client flow, pricing, and business management.",
        platforms: ["Instagram", "LinkedIn", "Behance"],
        niches: ["Creative", "Business", "Freelance"],
        funnelStage: "Awareness",
        buyingMotives: ["Stable income", "Professional growth", "Creative fulfillment"],
        corePains: ["Feast or famine cycle", "Undercharging", "Difficult clients", "No business skills"],
        desiredOutcomes: ["Consistent bookings", "Fair rates", "Dream clients", "Business systems"],
        voiceOfCustomer: {
          keywords: ["freelance", "creative business", "pricing", "client management", "portfolio"],
          buyerPhrases: ["How do I find clients?", "Am I charging enough?", "Tired of difficult clients", "Want to book out"],
        },
        messaging: {
          hooks: ["From starving artist to booked solid", "The pricing strategy that tripled my income", "Stop undercharging for your creative work"],
          angles: ["Business mastery", "Pricing confidence", "Client attraction"],
          promiseLine: "Build the sustainable creative business you deserve",
        },
        creativeCues: {
          visualStyle: ["Creative workspace", "Client projects", "Income dashboards"],
          adFormats: ["Success stories", "Pricing breakdowns", "Client testimonials"],
          shotIdeas: ["Designer at work", "Portfolio review", "Client meeting"],
        },
        targetingHints: {
          metaKeywords: ["freelance design", "creative business", "freelance pricing", "creative entrepreneur"],
          tiktokInterests: ["freelance life", "creative business", "design work"],
          pinterestKeywords: ["freelance tips", "creative business", "pricing strategy"],
        },
        offerFit: {
          productTypes: ["Business courses", "Templates", "Coaching"],
          bundles: ["Freelance business kit", "Contracts + pricing bundle"],
          leadMagnets: ["Freelance pricing guide", "Client onboarding template"],
        },
        proofCues: {
          reviewSnippets: ["Booked out 3 months in advance!", "Doubled my rates with confidence", "Finally making real money"],
          objectionsAnswered: ["Works for any creative field", "No huge audience needed", "Results in 60 days"],
        },
        scores: {
          marketSize: 6,
          urgency: 7,
          targetability: 8,
          competition: 6,
        },
        tags: ["creator-economy", "business", "scalable"],
        status: "active",
      },
      {
        slug: "sleep-deprived-parents",
        name: "Sleep-Deprived Parents",
        oneLiner: "Parents of infants and toddlers desperate for better sleep",
        shortDescription: "Exhausted parents with children aged 0-4 who are struggling with sleep deprivation and seeking proven methods to help their children (and themselves) sleep through the night.",
        platforms: ["Facebook", "Instagram", "Pinterest"],
        niches: ["Parenting", "Health", "Wellness"],
        funnelStage: "Decision",
        buyingMotives: ["Get more sleep", "Child's wellbeing", "Sanity preservation"],
        corePains: ["Chronic exhaustion", "Multiple night wakings", "Conflicting advice", "Relationship strain"],
        desiredOutcomes: ["Full night's sleep", "Happy rested child", "Better family dynamics", "Energy restored"],
        voiceOfCustomer: {
          keywords: ["sleep training", "baby sleep", "toddler sleep", "sleep consultant", "exhausted parent"],
          buyerPhrases: ["Haven't slept in months", "Tried everything", "So exhausted", "Desperate for sleep"],
        },
        messaging: {
          hooks: ["Finally, sleep through the night", "The gentle sleep method that actually works", "From exhausted to rested in 2 weeks"],
          angles: ["Gentle methods", "Proven results", "Expert guidance"],
          promiseLine: "Restore sleep for your entire family tonight",
        },
        creativeCues: {
          visualStyle: ["Peaceful sleeping children", "Rested parents", "Calm bedtime routines"],
          adFormats: ["Success stories", "Method explanations", "Expert testimonials"],
          shotIdeas: ["Baby sleeping peacefully", "Bedtime routine", "Rested parents in morning"],
        },
        targetingHints: {
          metaKeywords: ["baby sleep training", "toddler sleep", "sleep consultant", "baby won't sleep"],
          tiktokInterests: ["parenting", "baby sleep", "sleep training"],
          pinterestKeywords: ["baby sleep tips", "sleep training methods", "toddler sleep"],
        },
        offerFit: {
          productTypes: ["Sleep programs", "Consulting", "Sleep products"],
          bundles: ["Complete sleep solution", "Program + consultation bundle"],
          leadMagnets: ["Sleep assessment quiz", "Bedtime routine guide"],
        },
        proofCues: {
          reviewSnippets: ["Baby slept through the night in 5 days!", "Got my life back", "Gentle and effective"],
          objectionsAnswered: ["Works for all ages 0-4", "No cry-it-out required", "100% success rate"],
        },
        scores: {
          marketSize: 6,
          urgency: 10,
          targetability: 9,
          competition: 7,
        },
        tags: ["high-urgency", "emotional", "life-event"],
        status: "active",
      },
      {
        slug: "side-hustle-seekers",
        name: "Side Hustle Seekers",
        oneLiner: "9-to-5ers looking to build additional income streams",
        shortDescription: "Employed adults aged 25-45 who want to start a side business for extra income but struggle to find the time, ideas, or know-how to get started.",
        platforms: ["TikTok", "YouTube", "LinkedIn"],
        niches: ["Business", "Finance", "Career"],
        funnelStage: "Awareness",
        buyingMotives: ["Extra income", "Financial security", "Potential career change"],
        corePains: ["Limited time", "No business idea", "Overwhelmed by options", "Fear of failure"],
        desiredOutcomes: ["Additional income", "Skill development", "Flexibility", "Financial freedom"],
        voiceOfCustomer: {
          keywords: ["side hustle", "passive income", "extra income", "side business", "work from home"],
          buyerPhrases: ["Need extra money", "Don't know where to start", "No time for second job", "Want something scalable"],
        },
        messaging: {
          hooks: ["Start your side hustle in just 5 hours per week", "The side hustle that paid off my debt", "From idea to income in 30 days"],
          angles: ["Time efficient", "Low risk", "Scalable"],
          promiseLine: "Build your side income without burning out",
        },
        creativeCues: {
          visualStyle: ["Working after hours", "Income dashboards", "Success milestones"],
          adFormats: ["Income reports", "Getting started guides", "Success stories"],
          shotIdeas: ["Evening work session", "First sale celebration", "Side hustle workspace"],
        },
        targetingHints: {
          metaKeywords: ["side hustle ideas", "extra income", "start a side business", "passive income"],
          tiktokInterests: ["side hustle", "passive income", "entrepreneurship"],
          pinterestKeywords: ["side hustle ideas", "extra income tips", "start a business"],
        },
        offerFit: {
          productTypes: ["Online courses", "Business templates", "Coaching"],
          bundles: ["Side hustle starter kit", "Course + templates bundle"],
          leadMagnets: ["Side hustle ideas guide", "Income potential calculator"],
        },
        proofCues: {
          reviewSnippets: ["Making $2k/month in just 6 months", "Started with zero experience", "Still working full-time!"],
          objectionsAnswered: ["Only needs 5 hours/week", "Low startup cost", "No special skills required"],
        },
        scores: {
          marketSize: 9,
          urgency: 7,
          targetability: 8,
          competition: 8,
        },
        tags: ["high-volume", "aspirational", "scalable"],
        status: "active",
      },
      {
        slug: "health-conscious-seniors",
        name: "Health-Conscious Seniors",
        oneLiner: "Active retirees focused on maintaining independence and vitality",
        shortDescription: "Adults aged 60-75 who want to stay active, healthy, and independent as they age, seeking age-appropriate fitness, nutrition, and wellness solutions.",
        platforms: ["Facebook", "YouTube", "Google Ads"],
        niches: ["Health", "Fitness", "Wellness"],
        funnelStage: "Consideration",
        buyingMotives: ["Maintain independence", "Stay active", "Prevent decline"],
        corePains: ["Joint pain", "Balance issues", "Energy decline", "Fear of falling"],
        desiredOutcomes: ["Pain-free movement", "Strong balance", "More energy", "Active lifestyle"],
        voiceOfCustomer: {
          keywords: ["senior fitness", "low-impact", "joint-friendly", "balance exercises", "aging well"],
          buyerPhrases: ["Need something gentle on joints", "Want to stay active", "Worried about falling", "Used to be more active"],
        },
        messaging: {
          hooks: ["Stay strong and independent at any age", "The gentle workout that reversed my joint pain", "Age gracefully without giving up activities you love"],
          angles: ["Age-appropriate", "Pain relief", "Independence"],
          promiseLine: "Reclaim your strength and vitality at any age",
        },
        creativeCues: {
          visualStyle: ["Active seniors", "Gentle exercise demos", "Lifestyle activities"],
          adFormats: ["Exercise demonstrations", "Success stories", "Expert interviews"],
          shotIdeas: ["Senior yoga class", "Hiking with grandkids", "Active daily life"],
        },
        targetingHints: {
          metaKeywords: ["senior fitness", "exercises for seniors", "senior health", "active aging"],
          tiktokInterests: ["senior fitness", "healthy aging", "wellness"],
          pinterestKeywords: ["senior fitness", "exercises for seniors", "healthy aging"],
        },
        offerFit: {
          productTypes: ["Fitness programs", "Joint supplements", "Balance tools"],
          bundles: ["Senior wellness kit", "Exercise + nutrition bundle"],
          leadMagnets: ["Balance assessment", "Gentle exercise guide"],
        },
        proofCues: {
          reviewSnippets: ["Haven't felt this good in years!", "My joint pain is almost gone", "Playing with grandkids again"],
          objectionsAnswered: ["Safe for all fitness levels", "Doctor-approved", "Gentle on joints"],
        },
        scores: {
          marketSize: 7,
          urgency: 7,
          targetability: 9,
          competition: 5,
        },
        tags: ["growing-demographic", "health-focused", "premium"],
        status: "active",
      },
      {
        slug: "gaming-enthusiasts",
        name: "Gaming Enthusiasts",
        oneLiner: "Gamers looking to upgrade their setup and skills",
        shortDescription: "Passionate gamers aged 16-35 who want to improve their gaming performance, upgrade their equipment, and be part of the gaming community.",
        platforms: ["TikTok", "YouTube", "Twitch"],
        niches: ["Gaming", "Tech", "Entertainment"],
        funnelStage: "Consideration",
        buyingMotives: ["Better performance", "Competitive edge", "Community status"],
        corePains: ["Outdated equipment", "Skill plateau", "Missing out on new games", "Setup inadequacy"],
        desiredOutcomes: ["Pro-level setup", "Improved skills", "Smooth gameplay", "Community respect"],
        voiceOfCustomer: {
          keywords: ["gaming setup", "gaming gear", "fps boost", "gaming chair", "streaming setup"],
          buyerPhrases: ["Need to upgrade my setup", "Want better performance", "Looking for competitive advantage", "My setup is holding me back"],
        },
        messaging: {
          hooks: ["The gaming upgrade that changed everything", "From casual to competitive", "Stop blaming your setup, fix it"],
          angles: ["Performance optimization", "Competitive advantage", "Pro setup"],
          promiseLine: "Elevate your game with pro-level performance",
        },
        creativeCues: {
          visualStyle: ["RGB setups", "Gameplay footage", "Setup tours"],
          adFormats: ["Setup showcases", "Performance comparisons", "Review videos"],
          shotIdeas: ["Epic gaming setup", "Before/after performance", "Intense gaming session"],
        },
        targetingHints: {
          metaKeywords: ["gaming setup", "gaming gear", "gaming pc", "gaming accessories"],
          tiktokInterests: ["gaming", "pc gaming", "gaming setup"],
          pinterestKeywords: ["gaming setup ideas", "gaming room", "pc gaming setup"],
        },
        offerFit: {
          productTypes: ["Gaming peripherals", "PC upgrades", "Gaming furniture"],
          bundles: ["Complete setup bundle", "Competitive gaming kit"],
          leadMagnets: ["Setup optimization guide", "Gaming gear checklist"],
        },
        proofCues: {
          reviewSnippets: ["FPS increased by 40%!", "Leveled up my entire game", "Best gaming investment ever"],
          objectionsAnswered: ["Compatible with all platforms", "Professional quality", "30-day performance guarantee"],
        },
        scores: {
          marketSize: 8,
          urgency: 6,
          targetability: 9,
          competition: 8,
        },
        tags: ["tech-savvy", "high-engagement", "scalable"],
        status: "active",
      },
      {
        slug: "diy-wedding-planners",
        name: "DIY Wedding Planners",
        oneLiner: "Engaged couples planning their wedding on a budget",
        shortDescription: "Couples aged 25-35 planning their wedding who want a beautiful celebration without the huge price tag, willing to DIY but need guidance and resources.",
        platforms: ["Pinterest", "Instagram", "Facebook"],
        niches: ["Wedding", "DIY", "Events"],
        funnelStage: "Decision",
        buyingMotives: ["Save money", "Personal touch", "Dream wedding"],
        corePains: ["Budget constraints", "Overwhelming decisions", "Lack of experience", "Time pressure"],
        desiredOutcomes: ["Beautiful wedding", "Stay on budget", "Stress-free planning", "Personal touches"],
        voiceOfCustomer: {
          keywords: ["DIY wedding", "budget wedding", "wedding planning", "affordable wedding", "wedding on a budget"],
          buyerPhrases: ["Wedding costs too much", "Want DIY but overwhelmed", "Need budget-friendly ideas", "Don't know where to start"],
        },
        messaging: {
          hooks: ["Your dream wedding for half the cost", "DIY your wedding without the stress", "From $50k to $15k without sacrificing beauty"],
          angles: ["Budget-conscious", "Personalization", "Stress reduction"],
          promiseLine: "Create your dream wedding without the nightmare budget",
        },
        creativeCues: {
          visualStyle: ["Beautiful DIY weddings", "Before/after transformations", "Budget breakdowns"],
          adFormats: ["Wedding showcases", "Tutorial videos", "Budget planners"],
          shotIdeas: ["Stunning DIY reception", "Crafting wedding decor", "Budget-friendly ceremony"],
        },
        targetingHints: {
          metaKeywords: ["DIY wedding", "budget wedding planning", "affordable wedding", "wedding on a budget"],
          tiktokInterests: ["wedding planning", "DIY wedding", "budget wedding"],
          pinterestKeywords: ["DIY wedding ideas", "budget wedding", "wedding planning tips"],
        },
        offerFit: {
          productTypes: ["Planning guides", "DIY templates", "Vendor lists"],
          bundles: ["Complete DIY wedding kit", "Planning + templates bundle"],
          leadMagnets: ["Wedding budget calculator", "DIY wedding timeline"],
        },
        proofCues: {
          reviewSnippets: ["Saved $30k on our wedding!", "Everything looked professional", "Made planning so much easier"],
          objectionsAnswered: ["Looks expensive, not cheap", "Includes vendor recommendations", "Step-by-step guidance"],
        },
        scores: {
          marketSize: 6,
          urgency: 9,
          targetability: 10,
          competition: 6,
        },
        tags: ["life-event", "high-intent", "seasonal"],
        status: "active",
      },
      {
        slug: "language-learners",
        name: "Language Learners",
        oneLiner: "Adults trying to learn a new language but struggling with consistency",
        shortDescription: "Working professionals aged 25-50 learning a language for travel, work, or personal growth who struggle with traditional methods and lack of conversation practice.",
        platforms: ["YouTube", "Instagram", "Facebook"],
        niches: ["Education", "Travel", "Career"],
        funnelStage: "Awareness",
        buyingMotives: ["Career advancement", "Travel preparation", "Cognitive benefits"],
        corePains: ["Lack of time", "Forgetting what they learn", "Fear of speaking", "Boring traditional methods"],
        desiredOutcomes: ["Conversational fluency", "Travel confidence", "Career opportunities", "Cultural connection"],
        voiceOfCustomer: {
          keywords: ["learn language", "language app", "conversational", "fluency", "language learning"],
          buyerPhrases: ["Tried apps but forgot everything", "Too scared to speak", "Need something that works", "Want to be conversational"],
        },
        messaging: {
          hooks: ["Finally, language learning that actually sticks", "From zero to conversational in 90 days", "Stop studying, start speaking"],
          angles: ["Practical conversation", "Time efficient", "Confidence building"],
          promiseLine: "Speak confidently in your new language within 3 months",
        },
        creativeCues: {
          visualStyle: ["Real conversations", "Travel scenarios", "Success celebrations"],
          adFormats: ["Conversation demos", "Progress stories", "Method explanations"],
          shotIdeas: ["Ordering in foreign restaurant", "Making local friends", "Confident conversation"],
        },
        targetingHints: {
          metaKeywords: ["learn language", "language learning", "speak fluent", "language course"],
          tiktokInterests: ["language learning", "polyglot", "travel"],
          pinterestKeywords: ["language learning tips", "learn new language", "fluency guide"],
        },
        offerFit: {
          productTypes: ["Language courses", "Tutoring", "Learning apps"],
          bundles: ["Course + tutoring bundle", "Complete language kit"],
          leadMagnets: ["Conversation starter guide", "Language learning assessment"],
        },
        proofCues: {
          reviewSnippets: ["Had full conversations in 2 months!", "Finally something that stuck", "Traveled with confidence"],
          objectionsAnswered: ["Works for busy schedules", "15 minutes daily is enough", "Conversation-focused approach"],
        },
        scores: {
          marketSize: 8,
          urgency: 6,
          targetability: 7,
          competition: 7,
        },
        tags: ["educational", "evergreen", "global"],
        status: "active",
      },
    ];

    // Insert audiences and get their IDs for use cases and examples
    const audienceIds: Record<string, any> = {};
    
    for (const audience of audiences) {
      const id = await ctx.db.insert("audiences", audience);
      audienceIds[audience.slug] = id;
    }

    // Seed use cases for all personas
    // Busy Working Moms
    await ctx.db.insert("useCases", {
      audienceId: audienceIds["busy-working-moms"],
      title: "15-Minute Meal Campaign",
      steps: [
        "Create carousel ad showing 5 quick meal ideas",
        "Target working mothers aged 28-42 with interests in meal planning",
        "Use hook: 'Finally, dinner solved in 15 minutes'",
        "Drive to landing page with free meal planner",
        "Follow up with email sequence featuring meal kit offer"
      ],
      kpis: ["Cost per lead under $3", "Email open rate >25%", "Conversion rate >8%"],
    });

    await ctx.db.insert("useCases", {
      audienceId: audienceIds["busy-working-moms"],
      title: "Pinterest Recipe Pins Strategy",
      steps: [
        "Create 20 high-quality recipe pins with quick family meals",
        "Use keywords like 'quick dinner ideas' and 'family meals'",
        "Link to blog with full recipes and meal planning tips",
        "Retarget Pinterest visitors with meal kit ads",
        "Track saves and click-through rates"
      ],
      kpis: ["1000+ monthly saves", "CTR >2%", "Cost per acquisition under $5"],
    });

    // Fitness Beginners
    await ctx.db.insert("useCases", {
      audienceId: audienceIds["fitness-beginners"],
      title: "Home Workout Challenge",
      steps: [
        "Launch 7-day home workout challenge on social media",
        "Create daily workout videos under 20 minutes",
        "Use transformation stories as social proof",
        "Collect emails for challenge participation",
        "Upsell to full workout program at end of challenge"
      ],
      kpis: ["Challenge completion rate >60%", "Email list growth of 1000+", "Upsell conversion >15%"],
    });

    await ctx.db.insert("useCases", {
      audienceId: audienceIds["fitness-beginners"],
      title: "TikTok Beginner Workout Series",
      steps: [
        "Post daily 60-second beginner-friendly exercises on TikTok",
        "Use trending sounds and beginner fitness hashtags",
        "Share real testimonials from beginners in comments",
        "Add 'Free workout plan in bio' CTA",
        "Convert followers to email list with lead magnet"
      ],
      kpis: ["100k+ monthly views", "5% link click rate", "1000+ email signups"],
    });

    // Small Business Owners
    await ctx.db.insert("useCases", {
      audienceId: audienceIds["small-business-owners"],
      title: "LinkedIn Thought Leadership Campaign",
      steps: [
        "Post weekly tips on small business marketing challenges",
        "Share case studies with specific revenue results",
        "Engage in relevant LinkedIn groups",
        "Offer free marketing audit in posts",
        "Nurture leads with email workshop sequence"
      ],
      kpis: ["500+ post engagements monthly", "50+ audit bookings", "20% conversion to paid"],
    });

    await ctx.db.insert("useCases", {
      audienceId: audienceIds["small-business-owners"],
      title: "Google Ads Local Business Campaign",
      steps: [
        "Target 'marketing for small business' and related keywords",
        "Create landing page with ROI calculator",
        "Use ad copy focusing on time-saving and revenue growth",
        "Retarget with case study videos",
        "Follow up with consultation booking"
      ],
      kpis: ["Cost per lead under $25", "Landing page conversion >8%", "Consultation show rate >70%"],
    });

    // Skincare Enthusiasts
    await ctx.db.insert("useCases", {
      audienceId: audienceIds["skincare-enthusiasts"],
      title: "Instagram Before/After Campaign",
      steps: [
        "Share user-generated before/after transformations",
        "Post daily skincare routine videos and tips",
        "Use hashtags like #skincareroutine #glowingskin",
        "Drive to skin type quiz landing page",
        "Segment by skin type and send personalized product recommendations"
      ],
      kpis: ["5% engagement rate", "Quiz completion rate >40%", "Product conversion >12%"],
    });

    await ctx.db.insert("useCases", {
      audienceId: audienceIds["skincare-enthusiasts"],
      title: "TikTok Skincare Education Series",
      steps: [
        "Create ingredient education content (what to avoid, what works)",
        "Post morning/night routine videos",
        "Collaborate with micro-influencers for reviews",
        "Use trending skincare sounds and challenges",
        "Drive to exclusive discount code in bio"
      ],
      kpis: ["500k+ monthly views", "10k+ profile visits", "Conversion rate >8%"],
    });

    // New Pet Parents
    await ctx.db.insert("useCases", {
      audienceId: audienceIds["new-pet-parents"],
      title: "Facebook New Pet Owner Support Group",
      steps: [
        "Create private Facebook group for new pet parents",
        "Share daily training tips and Q&A sessions",
        "Post user success stories and photos",
        "Offer exclusive group discounts on training courses",
        "Convert engaged members to paid course"
      ],
      kpis: ["1000+ group members", "50+ daily active users", "15% conversion to paid"],
    });

    await ctx.db.insert("useCases", {
      audienceId: audienceIds["new-pet-parents"],
      title: "YouTube Puppy Training Series",
      steps: [
        "Create comprehensive puppy training playlist",
        "Target keywords like 'puppy training for beginners'",
        "Include problem-specific videos (potty training, biting, etc.)",
        "Add CTA for free training checklist",
        "Retarget viewers with full course ads"
      ],
      kpis: ["50k+ views per video", "Subscriber growth 500+/month", "Course conversion >10%"],
    });

    // Remote Workers
    await ctx.db.insert("useCases", {
      audienceId: audienceIds["remote-workers"],
      title: "LinkedIn Home Office Setup Guide Campaign",
      steps: [
        "Share detailed home office setup posts with product links",
        "Create productivity tips carousel posts",
        "Host LinkedIn Live on 'Mastering Remote Work'",
        "Offer free productivity assessment",
        "Promote home office product bundle"
      ],
      kpis: ["1000+ post engagements", "200+ assessment completions", "Bundle conversion >12%"],
    });

    await ctx.db.insert("useCases", {
      audienceId: audienceIds["remote-workers"],
      title: "YouTube Productivity Tool Reviews",
      steps: [
        "Review top remote work tools and software",
        "Create home office tour and setup videos",
        "Target 'work from home setup' keywords",
        "Include affiliate links in description",
        "Build email list with productivity templates"
      ],
      kpis: ["25k+ views per video", "Affiliate click rate >5%", "Email signup rate >8%"],
    });

    // College Students
    await ctx.db.insert("useCases", {
      audienceId: audienceIds["college-students"],
      title: "TikTok Study Tips Viral Campaign",
      steps: [
        "Post daily study hacks and college life tips",
        "Use trending college and study hashtags",
        "Share relatable college struggle content",
        "Promote free study planner in bio",
        "Upsell to premium study course"
      ],
      kpis: ["1M+ monthly views", "20k+ profile visits", "2000+ email signups"],
    });

    await ctx.db.insert("useCases", {
      audienceId: audienceIds["college-students"],
      title: "Instagram Story Study Session Series",
      steps: [
        "Post daily study-with-me sessions via Stories",
        "Share note-taking templates and GPA tracking tips",
        "Poll followers on study struggles and pain points",
        "Drive to free study resources landing page",
        "Convert with student-priced course offering"
      ],
      kpis: ["Story completion rate >60%", "Swipe-up rate >10%", "Course conversion >15%"],
    });

    // Retirement Planners
    await ctx.db.insert("useCases", {
      audienceId: audienceIds["retirement-planners"],
      title: "Facebook Retirement Readiness Quiz Campaign",
      steps: [
        "Create interactive retirement readiness quiz",
        "Target ages 40-55 interested in retirement planning",
        "Deliver personalized results with action steps",
        "Follow up with educational email series",
        "Offer free consultation for personalized plan"
      ],
      kpis: ["Quiz completion rate >50%", "Email open rate >30%", "Consultation booking >20%"],
    });

    await ctx.db.insert("useCases", {
      audienceId: audienceIds["retirement-planners"],
      title: "Google Ads Catch-Up Strategy Campaign",
      steps: [
        "Target keywords like 'behind on retirement savings'",
        "Create urgency-focused ad copy",
        "Landing page with retirement calculator",
        "Show catch-up contribution strategies",
        "Book planning consultations"
      ],
      kpis: ["Cost per lead under $40", "Calculator completion >60%", "Consultation conversion >25%"],
    });

    // Food Bloggers
    await ctx.db.insert("useCases", {
      audienceId: audienceIds["food-bloggers"],
      title: "Pinterest Food Photography Workshop Funnel",
      steps: [
        "Create food photography tips on Pinterest",
        "Target food bloggers and recipe creators",
        "Offer free photography cheat sheet",
        "Email sequence on monetization strategies",
        "Promote full food blogger course"
      ],
      kpis: ["5000+ monthly Pinterest clicks", "Email signup >25%", "Course conversion >10%"],
    });

    await ctx.db.insert("useCases", {
      audienceId: audienceIds["food-bloggers"],
      title: "Instagram Food Blogger Growth Challenge",
      steps: [
        "Host 7-day Instagram growth challenge for food bloggers",
        "Daily tasks on photography, captions, and engagement",
        "Create private challenge group",
        "Share monetization tips throughout",
        "Upsell to monetization course"
      ],
      kpis: ["500+ challenge participants", "Completion rate >50%", "Course conversion >20%"],
    });

    // Plant Parents
    await ctx.db.insert("useCases", {
      audienceId: audienceIds["plant-parents"],
      title: "TikTok Plant Care Tips Campaign",
      steps: [
        "Post daily plant care tips and troubleshooting",
        "Use plant parent and houseplant hashtags",
        "Show plant transformations and revivals",
        "Link to beginner plant care guide",
        "Promote easy-care plant bundles"
      ],
      kpis: ["500k+ monthly views", "Link clicks >5%", "Product conversion >8%"],
    });

    await ctx.db.insert("useCases", {
      audienceId: audienceIds["plant-parents"],
      title: "Instagram Plant Room Tour Series",
      steps: [
        "Feature user plant collections via Reels",
        "Share plant styling and care routines",
        "Partner with plant influencers",
        "Drive to plant care quiz",
        "Recommend personalized plant starter kits"
      ],
      kpis: ["50k+ Reel views", "Quiz completion >40%", "Starter kit conversion >12%"],
    });

    // Digital Nomads
    await ctx.db.insert("useCases", {
      audienceId: audienceIds["digital-nomads"],
      title: "YouTube Digital Nomad Destination Guides",
      steps: [
        "Create in-depth city guides for digital nomads",
        "Cover wifi speeds, coworking spaces, and costs",
        "Target 'best cities for digital nomads' keywords",
        "Promote nomad toolkit in description",
        "Build email list with destination comparison guide"
      ],
      kpis: ["100k+ views per video", "Email signup rate >6%", "Toolkit conversion >10%"],
    });

    await ctx.db.insert("useCases", {
      audienceId: audienceIds["digital-nomads"],
      title: "Instagram Nomad Life Behind-the-Scenes",
      steps: [
        "Share daily nomad life content and work setups",
        "Post coworking space reviews and wifi tests",
        "Collaborate with nomad community accounts",
        "Offer free digital nomad checklist",
        "Promote complete nomad starter bundle"
      ],
      kpis: ["3% engagement rate", "Story link clicks >8%", "Bundle conversion >15%"],
    });

    // New Home Buyers
    await ctx.db.insert("useCases", {
      audienceId: audienceIds["new-home-buyers"],
      title: "Facebook First-Time Buyer Workshop Series",
      steps: [
        "Host free live workshops on home buying process",
        "Target engaged couples and young professionals",
        "Cover mortgage basics, inspections, and negotiations",
        "Collect emails during registration",
        "Offer paid comprehensive course"
      ],
      kpis: ["200+ workshop attendees", "Attendance rate >60%", "Course conversion >18%"],
    });

    await ctx.db.insert("useCases", {
      audienceId: audienceIds["new-home-buyers"],
      title: "Pinterest Home Buying Checklist Campaign",
      steps: [
        "Create visual home buying checklists and timelines",
        "Target first-time home buyer keywords",
        "Link to interactive affordability calculator",
        "Capture emails with downloadable guide",
        "Promote buyer's course via email"
      ],
      kpis: ["10k+ monthly saves", "Calculator completion >50%", "Course conversion >12%"],
    });

    // Eco-Conscious Consumers
    await ctx.db.insert("useCases", {
      audienceId: audienceIds["eco-conscious-consumers"],
      title: "Instagram Zero Waste Swap Challenge",
      steps: [
        "Launch 30-day zero waste challenge",
        "Daily eco swap tips and product recommendations",
        "Create challenge hashtag and community",
        "Partner with sustainable brands",
        "Promote zero waste starter kit"
      ],
      kpis: ["2000+ challenge participants", "Hashtag uses >5000", "Starter kit conversion >20%"],
    });

    await ctx.db.insert("useCases", {
      audienceId: audienceIds["eco-conscious-consumers"],
      title: "TikTok Sustainable Living Education",
      steps: [
        "Post greenwashing education and brand comparisons",
        "Share easy eco swaps and impact metrics",
        "Use sustainability and zero waste hashtags",
        "Link to sustainable product guide",
        "Drive sales with exclusive eco bundle discount"
      ],
      kpis: ["750k+ monthly views", "Link clicks >6%", "Bundle conversion >10%"],
    });

    // Freelance Creatives
    await ctx.db.insert("useCases", {
      audienceId: audienceIds["freelance-creatives"],
      title: "LinkedIn Freelance Business Tips Campaign",
      steps: [
        "Share weekly freelance pricing and client tips",
        "Post rate calculators and contract templates",
        "Engage in freelance and creative groups",
        "Offer free client onboarding template",
        "Promote freelance business course"
      ],
      kpis: ["1000+ post impressions", "Template downloads >200", "Course conversion >15%"],
    });

    await ctx.db.insert("useCases", {
      audienceId: audienceIds["freelance-creatives"],
      title: "Instagram Freelance Portfolio Showcase",
      steps: [
        "Feature freelancer success stories and portfolios",
        "Share pricing transparency and earnings",
        "Host Instagram Lives on client acquisition",
        "Drive to free pricing guide download",
        "Upsell to complete freelance toolkit"
      ],
      kpis: ["Live attendance >200", "Pricing guide downloads >500", "Toolkit conversion >12%"],
    });

    // Sleep-Deprived Parents
    await ctx.db.insert("useCases", {
      audienceId: audienceIds["sleep-deprived-parents"],
      title: "Facebook Sleep Training Support Group",
      steps: [
        "Create private group for exhausted parents",
        "Share daily sleep tips and success stories",
        "Offer live Q&A with sleep consultant",
        "Provide free sleep assessment",
        "Convert to paid sleep program"
      ],
      kpis: ["500+ group members", "Daily engagement >30%", "Program conversion >25%"],
    });

    await ctx.db.insert("useCases", {
      audienceId: audienceIds["sleep-deprived-parents"],
      title: "Pinterest Baby Sleep Tips Campaign",
      steps: [
        "Create sleep training method infographics",
        "Target 'baby won't sleep' keywords",
        "Link to age-specific sleep guides",
        "Collect emails with bedtime routine template",
        "Promote complete sleep solution"
      ],
      kpis: ["15k+ monthly saves", "Email signup >20%", "Sleep solution conversion >18%"],
    });

    // Side Hustle Seekers
    await ctx.db.insert("useCases", {
      audienceId: audienceIds["side-hustle-seekers"],
      title: "TikTok Side Hustle Ideas Series",
      steps: [
        "Post daily side hustle ideas with income potential",
        "Share realistic earning timelines and tips",
        "Use side hustle and passive income hashtags",
        "Link to side hustle starter guide",
        "Promote comprehensive side hustle course"
      ],
      kpis: ["2M+ monthly views", "Profile visits >50k", "Course conversion >8%"],
    });

    await ctx.db.insert("useCases", {
      audienceId: audienceIds["side-hustle-seekers"],
      title: "YouTube Side Hustle Case Studies",
      steps: [
        "Create detailed income reports from side hustles",
        "Interview successful side hustlers",
        "Target 'how to start a side business' keywords",
        "Offer free side hustle idea generator",
        "Sell side hustle starter templates"
      ],
      kpis: ["75k+ views per video", "Email signup >10%", "Template conversion >12%"],
    });

    // Health-Conscious Seniors
    await ctx.db.insert("useCases", {
      audienceId: audienceIds["health-conscious-seniors"],
      title: "Facebook Senior Fitness Community",
      steps: [
        "Create supportive fitness group for seniors",
        "Post daily gentle exercise videos",
        "Share success stories and health tips",
        "Offer free balance assessment",
        "Promote senior wellness program"
      ],
      kpis: ["800+ group members", "Video views >1000 each", "Program conversion >20%"],
    });

    await ctx.db.insert("useCases", {
      audienceId: audienceIds["health-conscious-seniors"],
      title: "YouTube Senior Exercise Series",
      steps: [
        "Create chair yoga and low-impact exercise videos",
        "Target 'exercises for seniors' keywords",
        "Include modifications for different ability levels",
        "Offer free senior fitness guide",
        "Promote complete wellness program"
      ],
      kpis: ["100k+ views per video", "Email signup >12%", "Program conversion >15%"],
    });

    // Gaming Enthusiasts
    await ctx.db.insert("useCases", {
      audienceId: audienceIds["gaming-enthusiasts"],
      title: "TikTok Gaming Setup Showcases",
      steps: [
        "Post gaming setup tours and RGB configurations",
        "Share performance optimization tips",
        "Use gaming and pc setup hashtags",
        "Link to setup optimization guide",
        "Promote gaming gear bundle with discount"
      ],
      kpis: ["1M+ monthly views", "Link clicks >8%", "Gear bundle conversion >10%"],
    });

    await ctx.db.insert("useCases", {
      audienceId: audienceIds["gaming-enthusiasts"],
      title: "YouTube Gaming Gear Reviews",
      steps: [
        "Review latest gaming peripherals and equipment",
        "Include FPS comparisons and performance tests",
        "Target gaming gear review keywords",
        "Add affiliate links in description",
        "Build email list with gear recommendations guide"
      ],
      kpis: ["150k+ views per video", "Affiliate click rate >6%", "Email signup >8%"],
    });

    // DIY Wedding Planners
    await ctx.db.insert("useCases", {
      audienceId: audienceIds["diy-wedding-planners"],
      title: "Pinterest DIY Wedding Ideas Campaign",
      steps: [
        "Create stunning DIY wedding decor tutorials",
        "Target budget wedding keywords",
        "Show detailed budget breakdowns",
        "Link to wedding budget calculator",
        "Promote complete DIY wedding planning kit"
      ],
      kpis: ["50k+ monthly saves", "Calculator completion >55%", "Planning kit conversion >18%"],
    });

    await ctx.db.insert("useCases", {
      audienceId: audienceIds["diy-wedding-planners"],
      title: "Instagram Wedding Budget Success Stories",
      steps: [
        "Share real DIY weddings with budget breakdowns",
        "Post weekly DIY tutorials and vendor tips",
        "Create wedding planning countdown content",
        "Offer free wedding checklist",
        "Sell comprehensive DIY wedding course"
      ],
      kpis: ["5% engagement rate", "Checklist downloads >1000", "Course conversion >15%"],
    });

    // Language Learners
    await ctx.db.insert("useCases", {
      audienceId: audienceIds["language-learners"],
      title: "TikTok Language Learning Tips Series",
      steps: [
        "Post daily conversation phrases and pronunciation tips",
        "Share language learning hacks and mistakes",
        "Use language learning hashtags",
        "Link to conversation starter guide",
        "Promote language learning course"
      ],
      kpis: ["800k+ monthly views", "Profile visits >30k", "Course conversion >9%"],
    });

    await ctx.db.insert("useCases", {
      audienceId: audienceIds["language-learners"],
      title: "YouTube Language Immersion Method",
      steps: [
        "Create language learning methodology videos",
        "Show real conversation examples and progress",
        "Target 'how to learn [language]' keywords",
        "Offer free conversation practice guide",
        "Sell structured language course"
      ],
      kpis: ["60k+ views per video", "Email signup >11%", "Course conversion >13%"],
    });

    // Seed examples for all personas
    // Busy Working Moms
    await ctx.db.insert("examples", {
      audienceId: audienceIds["busy-working-moms"],
      type: "ad",
      platform: "Facebook",
      headline: "Finally, dinner solved in 15 minutes ⏰",
      bodyCopy: "Stop stressing about what's for dinner. These 5 quick meals will save your sanity (and your family will actually eat them). Get the free meal planner that's helping thousands of working moms reclaim their evenings. 👇",
      whyItWorks: [
        "Addresses the core pain point immediately",
        "Uses time-specific benefit (15 minutes)",
        "Includes social proof (thousands of moms)",
        "Clear call-to-action with free lead magnet"
      ],
    });

    await ctx.db.insert("examples", {
      audienceId: audienceIds["busy-working-moms"],
      type: "ad",
      platform: "Pinterest",
      headline: "5 Family Dinners Ready in 15 Minutes",
      bodyCopy: "Working mom approved! These simple recipes saved my evenings. No more takeout guilt. Pin this for quick dinner inspiration your kids will actually eat.",
      whyItWorks: [
        "Uses 'working mom approved' for relatability",
        "Addresses guilt pain point",
        "Focuses on kid approval (major concern)",
        "Action-oriented (pin this) for Pinterest platform"
      ],
    });

    // Fitness Beginners
    await ctx.db.insert("examples", {
      audienceId: audienceIds["fitness-beginners"],
      type: "ad",
      platform: "Instagram",
      headline: "No gym? No problem. Start here. 💪",
      bodyCopy: "This 20-minute home workout transformed Sarah from couch potato to confident in just 30 days. No equipment needed. No gym intimidation. Just results. Ready to start your transformation? Link in bio for free workout guide.",
      whyItWorks: [
        "Removes biggest objection (no gym needed)",
        "Uses specific transformation story",
        "Addresses intimidation factor",
        "Clear timeline and outcome promise"
      ],
    });

    await ctx.db.insert("examples", {
      audienceId: audienceIds["fitness-beginners"],
      type: "ad",
      platform: "TikTok",
      headline: "POV: You're too out of shape for the gym",
      bodyCopy: "Start with these 3 beginner exercises you can do in your living room. No judgment. No equipment. Just you getting stronger every day. Follow for daily beginner workouts.",
      whyItWorks: [
        "Uses trending POV format",
        "Validates the feeling of being out of shape",
        "Removes all barriers (equipment, judgment)",
        "Simple ask (follow) builds audience"
      ],
    });

    // Small Business Owners
    await ctx.db.insert("examples", {
      audienceId: audienceIds["small-business-owners"],
      type: "ad",
      platform: "LinkedIn",
      headline: "How This Local Business Got 47 New Customers in 30 Days",
      bodyCopy: "No huge budget. No marketing team. Just a simple system that works. See exactly what they did (and how you can copy it). Download the free case study.",
      whyItWorks: [
        "Specific, measurable result (47 customers, 30 days)",
        "Addresses budget and team limitations",
        "Promise of replicable system",
        "Case study format builds credibility"
      ],
    });

    await ctx.db.insert("examples", {
      audienceId: audienceIds["small-business-owners"],
      type: "ad",
      platform: "Google Ads",
      headline: "Small Business Marketing That Actually Works",
      bodyCopy: "Stop wasting money on marketing that doesn't bring customers. Get the proven system that's helping 1000+ small businesses grow. Free marketing audit included.",
      whyItWorks: [
        "Addresses waste/frustration pain point",
        "Focuses on ROI (bringing customers)",
        "Social proof (1000+ businesses)",
        "Free audit removes risk"
      ],
    });

    // Skincare Enthusiasts
    await ctx.db.insert("examples", {
      audienceId: audienceIds["skincare-enthusiasts"],
      type: "ad",
      platform: "Instagram",
      headline: "The glow-up your skin has been waiting for ✨",
      bodyCopy: "Clean ingredients. Visible results in 2 weeks. No harsh chemicals. Just science-backed skincare that actually works. Take our free skin quiz to find your perfect routine.",
      whyItWorks: [
        "Uses aspirational 'glow-up' language",
        "Addresses clean beauty trend",
        "Specific timeline (2 weeks)",
        "Personalization via quiz increases engagement"
      ],
    });

    await ctx.db.insert("examples", {
      audienceId: audienceIds["skincare-enthusiasts"],
      type: "ad",
      platform: "TikTok",
      headline: "Dermatologist reacts to viral skincare trends",
      bodyCopy: "Not everything on TikTok works for your skin. Here's what actually does. Follow for science-backed skincare tips (no BS).",
      whyItWorks: [
        "Taps into trend commentary format",
        "Builds authority (dermatologist)",
        "Promises education over hype",
        "No BS resonates with informed audience"
      ],
    });

    // New Pet Parents
    await ctx.db.insert("examples", {
      audienceId: audienceIds["new-pet-parents"],
      type: "ad",
      platform: "Facebook",
      headline: "New puppy parent? You're not alone in feeling overwhelmed",
      bodyCopy: "From potty training to first vet visit, we've got you covered. Join 10,000+ new pet parents getting daily tips and support. Free new puppy checklist inside.",
      whyItWorks: [
        "Validates anxious feelings",
        "Promises comprehensive support",
        "Community aspect (10,000+ parents)",
        "Actionable free resource"
      ],
    });

    await ctx.db.insert("examples", {
      audienceId: audienceIds["new-pet-parents"],
      type: "ad",
      platform: "Instagram",
      headline: "Is this normal puppy behavior? 🐕",
      bodyCopy: "Every new pet parent asks this. Get instant answers from certified trainers plus a step-by-step training guide. Because you want to do this right.",
      whyItWorks: [
        "Asks the exact question they're thinking",
        "Offers expert reassurance",
        "Addresses desire to be good pet parent",
        "Removes uncertainty"
      ],
    });

    // Remote Workers
    await ctx.db.insert("examples", {
      audienceId: audienceIds["remote-workers"],
      type: "ad",
      platform: "LinkedIn",
      headline: "Your home office is killing your productivity",
      bodyCopy: "Bad setup = bad focus. Here's how to create a workspace that actually helps you work. Free home office optimization checklist for remote professionals.",
      whyItWorks: [
        "Direct, attention-grabbing claim",
        "Promises solution to productivity pain",
        "Professional tone for LinkedIn",
        "Optimization framework appeals to this audience"
      ],
    });

    await ctx.db.insert("examples", {
      audienceId: audienceIds["remote-workers"],
      type: "ad",
      platform: "YouTube",
      headline: "My $3,000 Remote Work Setup (Full Tour)",
      bodyCopy: "After 3 years of remote work, here's exactly what's worth buying. Detailed review of every product, why I chose it, and cheaper alternatives. Links in description.",
      whyItWorks: [
        "Specific budget adds credibility",
        "Experience-based (3 years)",
        "Addresses budget concerns (cheaper alternatives)",
        "Detailed review format builds trust"
      ],
    });

    // College Students
    await ctx.db.insert("examples", {
      audienceId: audienceIds["college-students"],
      type: "ad",
      platform: "TikTok",
      headline: "How I went from 2.5 to 3.8 GPA",
      bodyCopy: "Not clickbait. Here's the exact study method that changed everything. No all-nighters. No stress. Just a system that actually works. Follow for more study tips.",
      whyItWorks: [
        "Dramatic, relatable transformation",
        "Addresses all-nighter culture",
        "Promises stress reduction",
        "System appeals to students seeking structure"
      ],
    });

    await ctx.db.insert("examples", {
      audienceId: audienceIds["college-students"],
      type: "ad",
      platform: "Instagram",
      headline: "Broke college student budget hacks 💰",
      bodyCopy: "Saved $500 last month with these simple tricks. No side hustle required. Get my free student budget template and stop stressing about money.",
      whyItWorks: [
        "Uses their exact language (broke college student)",
        "Specific savings amount (credibility)",
        "No extra work required (removes barrier)",
        "Addresses financial stress"
      ],
    });

    // Retirement Planners
    await ctx.db.insert("examples", {
      audienceId: audienceIds["retirement-planners"],
      type: "ad",
      platform: "Facebook",
      headline: "Behind on retirement? You're not alone",
      bodyCopy: "46% of Americans in their 40s haven't saved enough. But it's not too late. See how the catch-up strategy is helping people like you retire comfortably. Free retirement assessment.",
      whyItWorks: [
        "Normalizes the problem with statistics",
        "Offers hope (not too late)",
        "Specific strategy (catch-up)",
        "Assessment creates engagement"
      ],
    });

    await ctx.db.insert("examples", {
      audienceId: audienceIds["retirement-planners"],
      type: "ad",
      platform: "Google Ads",
      headline: "Retirement Planning for Late Starters",
      bodyCopy: "Turn anxiety into action. Personalized retirement plans for professionals 40-55. Free consultation shows exactly where you stand and how to catch up.",
      whyItWorks: [
        "Targets exact age range",
        "Reframes anxiety as actionable",
        "Personalization appeals to this group",
        "Free consultation removes barrier"
      ],
    });

    // Food Bloggers
    await ctx.db.insert("examples", {
      audienceId: audienceIds["food-bloggers"],
      type: "ad",
      platform: "Pinterest",
      headline: "Make Money Food Blogging: Complete Guide",
      bodyCopy: "From hobby to $3k/month. How to monetize your food blog with brand deals, ads, and products. Free food blogger monetization checklist.",
      whyItWorks: [
        "Specific income goal ($3k/month)",
        "Lists multiple monetization paths",
        "Transformation (hobby to income)",
        "Actionable checklist format"
      ],
    });

    await ctx.db.insert("examples", {
      audienceId: audienceIds["food-bloggers"],
      type: "ad",
      platform: "Instagram",
      headline: "Your food photos deserve better 📸",
      bodyCopy: "Amateur lighting is holding you back. Learn the 3 simple tricks that made my food photography look professional (and got me brand deals). Free guide in bio.",
      whyItWorks: [
        "Identifies specific problem (lighting)",
        "Simple solution (3 tricks)",
        "Promise of professional results",
        "Mentions brand deals (desired outcome)"
      ],
    });

    // Plant Parents
    await ctx.db.insert("examples", {
      audienceId: audienceIds["plant-parents"],
      type: "ad",
      platform: "TikTok",
      headline: "POV: You just killed another plant 🪴",
      bodyCopy: "It's not you, it's the plant. Start with these 5 actually unkillable plants. Even if you've failed before. Follow for plant care that actually makes sense.",
      whyItWorks: [
        "Uses trending POV format",
        "Removes shame/guilt",
        "Specific solution (5 plants)",
        "Acknowledges past failures"
      ],
    });

    await ctx.db.insert("examples", {
      audienceId: audienceIds["plant-parents"],
      type: "ad",
      platform: "Instagram",
      headline: "From plant killer to plant parent in 30 days",
      bodyCopy: "My secret? These foolproof plants + this simple care routine. Now I have 50+ thriving plants. Start your plant journey with our beginner plant care guide.",
      whyItWorks: [
        "Relatable transformation",
        "Social proof (50+ plants)",
        "Simple system approach",
        "Beginner-focused removes intimidation"
      ],
    });

    // Digital Nomads
    await ctx.db.insert("examples", {
      audienceId: audienceIds["digital-nomads"],
      type: "ad",
      platform: "YouTube",
      headline: "Living in Bali as a Digital Nomad: Real Costs",
      bodyCopy: "Full breakdown of my monthly expenses including rent, coworking, food, and wifi. Plus the hidden costs no one tells you about. Perfect for planning your nomad journey.",
      whyItWorks: [
        "Transparency builds trust",
        "Covers all cost categories",
        "Addresses hidden costs (adds value)",
        "Helps planning (desired outcome)"
      ],
    });

    await ctx.db.insert("examples", {
      audienceId: audienceIds["digital-nomads"],
      type: "ad",
      platform: "Instagram",
      headline: "Work from anywhere without the wifi stress",
      bodyCopy: "My complete connectivity setup: backup wifi, VPN, and tools that keep me online in 15+ countries. Get the digital nomad tech guide that actually works.",
      whyItWorks: [
        "Addresses #1 pain point (wifi)",
        "Shows experience (15+ countries)",
        "Comprehensive solution (complete setup)",
        "Reliability promise"
      ],
    });

    // New Home Buyers
    await ctx.db.insert("examples", {
      audienceId: audienceIds["new-home-buyers"],
      type: "ad",
      platform: "Facebook",
      headline: "First-time home buyer mistakes that cost you thousands",
      bodyCopy: "I learned the hard way so you don't have to. Avoid these 7 costly mistakes and save $20k+ on your home purchase. Free first-time buyer checklist.",
      whyItWorks: [
        "Fear-based hook (mistakes)",
        "Specific savings ($20k+)",
        "Social proof through experience",
        "Comprehensive checklist"
      ],
    });

    await ctx.db.insert("examples", {
      audienceId: audienceIds["new-home-buyers"],
      type: "ad",
      platform: "Pinterest",
      headline: "First Home Buying Checklist (Free Download)",
      bodyCopy: "Everything you need to know before buying your first home. From pre-approval to closing day. Pin this to guide your home buying journey.",
      whyItWorks: [
        "Comprehensive approach appeals to nervous buyers",
        "Timeline clarity (pre-approval to closing)",
        "Actionable format (checklist)",
        "Pinterest-friendly save/pin CTA"
      ],
    });

    // Eco-Conscious Consumers
    await ctx.db.insert("examples", {
      audienceId: audienceIds["eco-conscious-consumers"],
      type: "ad",
      platform: "Instagram",
      headline: "Sustainable living that doesn't break the bank",
      bodyCopy: "I cut my waste by 70% and actually SAVED money. Here are the affordable eco swaps that made the biggest difference. Get my free zero waste starter guide.",
      whyItWorks: [
        "Addresses price concern upfront",
        "Specific impact metric (70% waste reduction)",
        "Money-saving angle",
        "Beginner-friendly (starter guide)"
      ],
    });

    await ctx.db.insert("examples", {
      audienceId: audienceIds["eco-conscious-consumers"],
      type: "ad",
      platform: "TikTok",
      headline: "Exposing greenwashing: Brand edition",
      bodyCopy: "Just because it says 'eco-friendly' doesn't mean it is. Here's how to spot fake sustainability claims. Follow for real eco brand recommendations.",
      whyItWorks: [
        "Education format builds trust",
        "Addresses greenwashing pain point",
        "Empowers informed decisions",
        "Positions as authority"
      ],
    });

    // Freelance Creatives
    await ctx.db.insert("examples", {
      audienceId: audienceIds["freelance-creatives"],
      type: "ad",
      platform: "LinkedIn",
      headline: "Stop undercharging for your creative work",
      bodyCopy: "I doubled my rates and got MORE clients. Here's the pricing strategy that changed my freelance business. Free rate calculator for designers and creatives.",
      whyItWorks: [
        "Addresses core pain (undercharging)",
        "Counterintuitive result (more clients at higher rates)",
        "Specific tool (rate calculator)",
        "Platform-appropriate professional tone"
      ],
    });

    await ctx.db.insert("examples", {
      audienceId: audienceIds["freelance-creatives"],
      type: "ad",
      platform: "Instagram",
      headline: "From feast to famine no more",
      bodyCopy: "How I went from inconsistent freelance gigs to booked 3 months out. My exact client acquisition system. Get the freelance business toolkit.",
      whyItWorks: [
        "Uses their exact language (feast/famine)",
        "Specific outcome (booked 3 months out)",
        "System approach (replicable)",
        "Complete toolkit (comprehensive)"
      ],
    });

    // Sleep-Deprived Parents
    await ctx.db.insert("examples", {
      audienceId: audienceIds["sleep-deprived-parents"],
      type: "ad",
      platform: "Facebook",
      headline: "Baby slept through the night in 5 days",
      bodyCopy: "I was desperate. Tried everything. This gentle method finally worked (no cry-it-out). If you're exhausted and at your breaking point, start here. Free sleep assessment.",
      whyItWorks: [
        "Dramatic, specific result (5 days)",
        "Validates desperation",
        "Addresses cry-it-out concern",
        "Emotional appeal to breaking point"
      ],
    });

    await ctx.db.insert("examples", {
      audienceId: audienceIds["sleep-deprived-parents"],
      type: "ad",
      platform: "Pinterest",
      headline: "Gentle Sleep Training That Actually Works",
      bodyCopy: "No tears. Just sleep. Our age-by-age sleep guides have helped 5,000+ exhausted parents. Pin this for when you're ready to get your nights back.",
      whyItWorks: [
        "Promises no tears (major concern)",
        "Social proof (5,000+ parents)",
        "Age-specific (personalized)",
        "Outcome-focused (get nights back)"
      ],
    });

    // Side Hustle Seekers
    await ctx.db.insert("examples", {
      audienceId: audienceIds["side-hustle-seekers"],
      type: "ad",
      platform: "TikTok",
      headline: "Side hustles that actually made me money",
      bodyCopy: "Tried 12, these 3 worked. Real income breakdown included. No fluff, no scams. Just what actually works in 2024. Follow for realistic side hustle tips.",
      whyItWorks: [
        "Transparency builds trust (tried 12)",
        "Real results focus",
        "Addresses scam concerns",
        "Timely (2024 context)"
      ],
    });

    await ctx.db.insert("examples", {
      audienceId: audienceIds["side-hustle-seekers"],
      type: "ad",
      platform: "YouTube",
      headline: "$2,000/Month Side Hustle (While Working Full-Time)",
      bodyCopy: "How I built a side income with just 5 hours per week. Complete breakdown of what I do, how long it took, and how you can start. No special skills required.",
      whyItWorks: [
        "Specific income goal ($2k/month)",
        "Addresses time constraint (5 hours)",
        "Full transparency (complete breakdown)",
        "Low barrier (no special skills)"
      ],
    });

    // Health-Conscious Seniors
    await ctx.db.insert("examples", {
      audienceId: audienceIds["health-conscious-seniors"],
      type: "ad",
      platform: "Facebook",
      headline: "Stay active at any age: Gentle exercises that work",
      bodyCopy: "Joint-friendly workouts designed for ages 60+. No gym required. Feel stronger and more balanced in 4 weeks. Free senior fitness guide with modifications.",
      whyItWorks: [
        "Age-specific (60+) shows understanding",
        "Addresses joint pain concern",
        "Specific timeline (4 weeks)",
        "Modifications show accessibility"
      ],
    });

    await ctx.db.insert("examples", {
      audienceId: audienceIds["health-conscious-seniors"],
      type: "ad",
      platform: "YouTube",
      headline: "Chair Yoga for Seniors: 20-Minute Full Body Workout",
      bodyCopy: "Perfect for those with balance concerns or joint pain. Follow along at your own pace. Improve flexibility and strength without floor exercises.",
      whyItWorks: [
        "Removes fall risk (chair-based)",
        "Addresses specific concerns",
        "Flexible pacing (own pace)",
        "Promises full body benefits"
      ],
    });

    // Gaming Enthusiasts
    await ctx.db.insert("examples", {
      audienceId: audienceIds["gaming-enthusiasts"],
      type: "ad",
      platform: "TikTok",
      headline: "My FPS increased 40% with this one change",
      bodyCopy: "Not clickbait. Your monitor settings are holding you back. Here's exactly what to change for competitive gaming. Follow for daily gaming optimization tips.",
      whyItWorks: [
        "Specific, measurable result (40%)",
        "Addresses competitive advantage",
        "Simple solution (one change)",
        "Actionable (exact settings)"
      ],
    });

    await ctx.db.insert("examples", {
      audienceId: audienceIds["gaming-enthusiasts"],
      type: "ad",
      platform: "YouTube",
      headline: "$1,500 Gaming Setup vs $5,000: Worth It?",
      bodyCopy: "Full performance comparison. FPS benchmarks. Honest review of where to spend and where to save. Perfect for building your first serious gaming setup.",
      whyItWorks: [
        "Budget comparison (relatable)",
        "Objective testing (FPS benchmarks)",
        "Value-focused (where to spend/save)",
        "Helps decision-making"
      ],
    });

    // DIY Wedding Planners
    await ctx.db.insert("examples", {
      audienceId: audienceIds["diy-wedding-planners"],
      type: "ad",
      platform: "Pinterest",
      headline: "DIY Wedding on $15k Budget (Full Breakdown)",
      bodyCopy: "150 guests. Beautiful reception. Professional photos. Here's exactly where we spent and saved. Pin this for budget wedding inspiration that doesn't look cheap.",
      whyItWorks: [
        "Specific budget builds credibility",
        "Guest count context (scalable)",
        "Addresses 'looking cheap' concern",
        "Complete transparency"
      ],
    });

    await ctx.db.insert("examples", {
      audienceId: audienceIds["diy-wedding-planners"],
      type: "ad",
      platform: "Instagram",
      headline: "Your dream wedding for half the cost",
      bodyCopy: "DIY doesn't mean stressful. Here's my complete planning system that saved us $30k without sacrificing beauty. Get the DIY wedding planning toolkit.",
      whyItWorks: [
        "Addresses stress concern",
        "Dramatic savings ($30k)",
        "Beauty reassurance",
        "System approach (replicable)"
      ],
    });

    // Language Learners
    await ctx.db.insert("examples", {
      audienceId: audienceIds["language-learners"],
      type: "ad",
      platform: "Instagram",
      headline: "Conversational in 90 days (not fluent, but functional)",
      bodyCopy: "Realistic language learning. No BS. Just the method that got me speaking Spanish confidently in 3 months. Perfect for busy adults. Get my free conversation starter guide.",
      whyItWorks: [
        "Sets realistic expectations",
        "Specific timeline (90 days)",
        "Relatable proof (Spanish)",
        "Targets busy adults specifically"
      ],
    });

    await ctx.db.insert("examples", {
      audienceId: audienceIds["language-learners"],
      type: "ad",
      platform: "YouTube",
      headline: "Why Traditional Language Learning Doesn't Work (And What Does)",
      bodyCopy: "I wasted 2 years on apps and textbooks. Then I tried this conversation-focused method. Now I speak 3 languages. Here's the complete breakdown.",
      whyItWorks: [
        "Addresses failed attempts",
        "Provides alternative method",
        "Strong social proof (3 languages)",
        "Educational format builds authority"
      ],
    });

    return { success: true, message: "Sample data seeded successfully!" };
  },
});
