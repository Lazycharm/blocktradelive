// All rates are in AED per 1,000 units. Minimum order = 30 AED.
// min is calculated as Math.ceil(30 / rate * 1000) but never below a sensible floor.
// Conversion base: 1 USD ≈ 3.67 AED

export const platforms = [
  { id: "all", label: "All Platforms" },
  { id: "instagram", label: "Instagram" },
  { id: "tiktok", label: "TikTok" },
  { id: "youtube", label: "YouTube" },
  { id: "facebook", label: "Facebook" },
  { id: "twitter", label: "Twitter / X" },
  { id: "snapchat", label: "Snapchat" },
  { id: "traffic", label: "Website Traffic" },
  { id: "spotify", label: "Spotify" },
  { id: "telegram", label: "Telegram" },
];

export const serviceTypes = [
  "Followers", "Likes", "Views", "Comments", "Subscribers",
  "Shares", "Story", "Live Stream", "Saves", "Impressions",
  "Engagement", "Traffic", "Plays", "Members", "Other"
];

// Helper: compute min qty so that cost >= 30 AED
function minQty(rate, floor = 100) {
  return Math.max(floor, Math.ceil((30 / rate) * 1000));
}

export const services = [
  // ── Instagram ──────────────────────────────────────────────
  { id: 14304, platform: "instagram", type: "Views",       name: "Instagram Video Views [Max Unlimited] | Fast Instant",                    rate: 0.04,   min: minQty(0.04, 1000),   max: 100000000,   time: "23 min", refill: true,  badges: ["fast", "recommended"] },
  { id: 17850, platform: "instagram", type: "Followers",   name: "Instagram Followers [Max 100K] | High Quality | Instant",                  rate: 3.56,   min: minQty(3.56, 100),    max: 100000,      time: "10 min", refill: false, badges: ["hq"] },
  { id: 17845, platform: "instagram", type: "Followers",   name: "Instagram Followers [Max 100K] | Real Profiles | 30 Days Refill",          rate: 4.99,   min: minQty(4.99, 100),    max: 100000,      time: "4h",     refill: true,  badges: ["real", "refill"] },
  { id: 6202,  platform: "instagram", type: "Likes",       name: "Instagram Likes [Max 100K] | Real Profiles | Instant",                     rate: 1.84,   min: minQty(1.84, 500),    max: 300000,      time: "19 min", refill: false, badges: ["real"] },
  { id: 10914, platform: "instagram", type: "Comments",    name: "Instagram Comments [Custom] | HQ | Instant",                              rate: 77.07,  min: minQty(77.07, 50),    max: 1000,        time: "5 min",  refill: false, badges: ["hq", "fast"] },
  { id: 11165, platform: "instagram", type: "Story",       name: "Instagram Story Views | Max 1M | All Stories",                             rate: 0.44,   min: minQty(0.44, 1000),   max: 15000,       time: "9 min",  refill: false, badges: ["fast"] },
  { id: 6394,  platform: "instagram", type: "Saves",       name: "Instagram Saves [Max 5K] | Very Instant",                                  rate: 0.04,   min: minQty(0.04, 1000),   max: 50000,       time: "7h",     refill: false, badges: ["recommended"] },
  { id: 17780, platform: "instagram", type: "Likes",       name: "Instagram Likes | Max 500K | Low Drop HQ",                                 rate: 0.44,   min: minQty(0.44, 500),    max: 500000,      time: "56 min", refill: false, badges: ["hq"] },
  { id: 16805, platform: "instagram", type: "Likes",       name: "Instagram Likes | Max 5M | Instant",                                       rate: 0.66,   min: minQty(0.66, 500),    max: 5000000,     time: "8 min",  refill: false, badges: ["fast"] },
  { id: 14384, platform: "instagram", type: "Impressions", name: "Instagram Reach + Impressions [Max 1M] | Instant",                         rate: 0.22,   min: minQty(0.22, 1000),   max: 1000000,     time: "2 min",  refill: false, badges: ["fast"] },
  { id: 12328, platform: "instagram", type: "Views",       name: "Instagram View + Reach + Impression + Profile Visit [Max 50M]",            rate: 0.48,   min: minQty(0.48, 1000),   max: 10000000,    time: "5 min",  refill: false, badges: ["recommended"] },
  { id: 16919, platform: "instagram", type: "Shares",      name: "Instagram Shares | 10M | No Drop | Instant",                               rate: 0.07,   min: minQty(0.07, 1000),   max: 10000000,    time: "6 min",  refill: false, badges: ["fast"] },
  { id: 14393, platform: "instagram", type: "Engagement",  name: "Instagram Engagement + Shares [Max 100K] | Instant",                       rate: 2.28,   min: minQty(2.28, 500),    max: 100000,      time: "1 min",  refill: false, badges: ["fast"] },

  // ── TikTok ─────────────────────────────────────────────────
  { id: 17832, platform: "tiktok",    type: "Views",       name: "TikTok Video Views [Max Unlimited] | Fast Complete",                       rate: 0.04,   min: minQty(0.04, 1000),   max: 2000000000,  time: "4h",     refill: true,  badges: ["recommended", "refill"] },
  { id: 17838, platform: "tiktok",    type: "Live Stream", name: "TikTok Live Stream Views [Max 20K] | 15 Minutes",                          rate: 4.04,   min: minQty(4.04, 100),    max: 5000,        time: "25 min", refill: false, badges: [] },
  { id: 14797, platform: "tiktok",    type: "Followers",   name: "TikTok Followers [HQ Photo Profiles] | Max 500M",                          rate: 12.0,   min: minQty(12.0, 100),    max: 10000000,    time: "1h 30m", refill: false, badges: ["hq"] },
  { id: 16927, platform: "tiktok",    type: "Followers",   name: "TikTok Followers Worldwide [HQ+REAL] [50K] | 30D Refill",                  rate: 9.99,   min: minQty(9.99, 100),    max: 10000000,    time: "15 min", refill: true,  badges: ["real", "refill", "fast"] },
  { id: 12571, platform: "tiktok",    type: "Likes",       name: "TikTok Likes | Max 200K | SuperInstant | 20K/Day",                         rate: 0.70,   min: minQty(0.70, 500),    max: 10000000,    time: "7 min",  refill: false, badges: ["fast"] },
  { id: 12572, platform: "tiktok",    type: "Shares",      name: "TikTok Shares | Max 500K | Instant",                                       rate: 1.10,   min: minQty(1.10, 500),    max: 500000,      time: "10 min", refill: false, badges: ["fast"] },
  { id: 12575, platform: "tiktok",    type: "Comments",    name: "TikTok Custom Comments | HQ | Max 5K",                                     rate: 55.05,  min: minQty(55.05, 50),    max: 5000,        time: "20 min", refill: false, badges: ["hq"] },

  // ── YouTube ────────────────────────────────────────────────
  { id: 11029, platform: "youtube",   type: "Views",       name: "YouTube Watch Time + Views + 5% Like [100% Real] | 30D Refill",            rate: 38.68,  min: minQty(38.68, 100),   max: 100000,      time: "4h",     refill: true,  badges: ["real", "refill"] },
  { id: 6401,  platform: "youtube",   type: "Subscribers", name: "YouTube Subscriber [Non-Drop] | 300/Day | 90 Day Refill",                   rate: 132.12, min: minQty(132.12, 100),  max: 1000000,     time: "1 day",  refill: true,  badges: ["non-drop", "refill"] },
  { id: 17815, platform: "youtube",   type: "Likes",       name: "YouTube Likes [30D Refill] [Max 100K] | 50K/Day | Non Drop",               rate: 3.30,   min: minQty(3.30, 100),    max: 100000,      time: "3 min",  refill: true,  badges: ["non-drop", "refill", "fast"] },
  { id: 13351, platform: "youtube",   type: "Views",       name: "YouTube Video Views [No Refill] [Max 100K]",                               rate: 2.13,   min: minQty(2.13, 500),    max: 1000000,     time: "5h",     refill: false, badges: [] },
  { id: 14853, platform: "youtube",   type: "Views",       name: "YouTube Views [3-5K/Day] | Direct + External | Lifetime Guarantee",         rate: 4.26,   min: minQty(4.26, 500),    max: 10000000,    time: "5h",     refill: true,  badges: ["refill"] },
  { id: 14019, platform: "youtube",   type: "Comments",    name: "YouTube Custom Comments [Max 500K] | 30 Day Guaranteed",                    rate: 27.27,  min: minQty(27.27, 50),    max: 500000,      time: "35 min", refill: true,  badges: ["hq", "refill"] },
  { id: 11567, platform: "youtube",   type: "Likes",       name: "YouTube Short Likes | No Refill | Max 15K",                                rate: 0.33,   min: minQty(0.33, 500),    max: 1000000,     time: "4 min",  refill: false, badges: ["fast"] },
  { id: 11565, platform: "youtube",   type: "Views",       name: "YouTube Shorts Views | Lifetime Guarantee | Max 2M",                       rate: 4.22,   min: minQty(4.22, 500),    max: 1000000,     time: "11h",    refill: true,  badges: ["refill"] },

  // ── Facebook ───────────────────────────────────────────────
  { id: 10918, platform: "facebook",  type: "Followers",   name: "Facebook Page Likes + Followers | Non Drop | 30D Refill",                  rate: 3.89,   min: minQty(3.89, 200),    max: 1000000,     time: "3h",     refill: true,  badges: ["non-drop", "refill"] },
  { id: 10917, platform: "facebook",  type: "Followers",   name: "Facebook Profile Followers | Non Drop | 100K/Day | 30D Refill",            rate: 4.26,   min: minQty(4.26, 200),    max: 5000000,     time: "4h",     refill: true,  badges: ["non-drop", "refill"] },
  { id: 10919, platform: "facebook",  type: "Likes",       name: "Facebook Post Likes | Max 20K | No Refill | 10K/Day",                      rate: 1.76,   min: minQty(1.76, 200),    max: 500000,      time: "2h",     refill: false, badges: [] },
  { id: 14024, platform: "facebook",  type: "Views",       name: "Facebook Video/Reel Views | Speed 500K/Day",                               rate: 0.15,   min: minQty(0.15, 1000),   max: 1000000000,  time: "3h",     refill: false, badges: ["fast"] },
  { id: 14025, platform: "facebook",  type: "Comments",    name: "Facebook Custom Comments | 500/Day | Instant",                             rate: 32.48,  min: minQty(32.48, 50),    max: 1000000,     time: "57 min", refill: false, badges: ["fast"] },
  { id: 15624, platform: "facebook",  type: "Views",       name: "Facebook Video/Reel Plays | Lifetime Refill",                              rate: 0.66,   min: minQty(0.66, 1000),   max: 10000000,    time: "43 min", refill: true,  badges: ["refill"] },

  // ── Twitter / X ────────────────────────────────────────────
  { id: 12573, platform: "twitter",   type: "Followers",   name: "Twitter Real Followers [Max 100K] | Instant | No Refill",                  rate: 91.02,  min: minQty(91.02, 100),   max: 50000,       time: "1h",     refill: false, badges: ["real"] },
  { id: 12574, platform: "twitter",   type: "Followers",   name: "Twitter Real Followers [Max 100K] | 30 Day Refill",                        rate: 113.77, min: minQty(113.77, 100),  max: 50000,       time: "1h",     refill: true,  badges: ["real", "refill"] },
  { id: 12330, platform: "twitter",   type: "Likes",       name: "Twitter Likes | Max 10K | SuperInstant | 10K/Day",                         rate: 16.52,  min: minQty(16.52, 200),   max: 10000,       time: "1h",     refill: false, badges: ["fast"] },
  { id: 7056,  platform: "twitter",   type: "Views",       name: "Twitter Tweet Views | Max 50M | Super INSTANT",                            rate: 0.03,   min: minQty(0.03, 1000),   max: 1000000,     time: "5 min",  refill: false, badges: ["fast", "recommended"] },
  { id: 14027, platform: "twitter",   type: "Shares",      name: "Twitter Retweets [Max 10K] | Instant | 10K/Day",                           rate: 5.03,   min: minQty(5.03, 500),    max: 1000,        time: "16h",    refill: false, badges: [] },

  // ── Snapchat ───────────────────────────────────────────────
  { id: 30001, platform: "snapchat",  type: "Followers",   name: "Snapchat Followers | Real Accounts | Max 50K",                             rate: 7.34,   min: minQty(7.34, 200),    max: 50000,       time: "2h",     refill: false, badges: ["real"] },
  { id: 30002, platform: "snapchat",  type: "Views",       name: "Snapchat Story Views | Max 500K | Instant",                                rate: 0.55,   min: minQty(0.55, 1000),   max: 500000,      time: "30 min", refill: false, badges: ["fast"] },
  { id: 30003, platform: "snapchat",  type: "Views",       name: "Snapchat Spotlight Views | Max 1M | Fast",                                 rate: 1.10,   min: minQty(1.10, 1000),   max: 1000000,     time: "1h",     refill: false, badges: ["fast"] },

  // ── Website Traffic ─────────────────────────────────────────
  { id: 40001, platform: "traffic",   type: "Traffic",     name: "Website Traffic | Worldwide | Real Visitors | Max 1M/Day",                 rate: 0.37,   min: minQty(0.37, 1000),   max: 10000000,    time: "24h",    refill: false, badges: ["recommended"] },
  { id: 40002, platform: "traffic",   type: "Traffic",     name: "Website Traffic | GEO Targeted | Max 500K",                                rate: 2.94,   min: minQty(2.94, 500),    max: 500000,      time: "24h",    refill: false, badges: ["hq"] },
  { id: 40003, platform: "traffic",   type: "Traffic",     name: "Website Traffic | Region Targeted | Max 1M",                               rate: 2.20,   min: minQty(2.20, 500),    max: 1000000,     time: "24h",    refill: false, badges: ["hq"] },
  { id: 40004, platform: "traffic",   type: "Traffic",     name: "Website Traffic | SEO Organic-Looking | Max 500K",                         rate: 4.77,   min: minQty(4.77, 500),    max: 500000,      time: "48h",    refill: false, badges: ["recommended"] },
  { id: 40005, platform: "traffic",   type: "Traffic",     name: "Website Traffic | Social Referral (Facebook/Instagram) | Max 1M",          rate: 1.47,   min: minQty(1.47, 1000),   max: 1000000,     time: "24h",    refill: false, badges: [] },
  { id: 40006, platform: "traffic",   type: "Traffic",     name: "Website Traffic | Direct | Bounce Rate < 10% | Max 250K",                  rate: 7.34,   min: minQty(7.34, 200),    max: 250000,      time: "48h",    refill: false, badges: ["hq"] },
  { id: 40007, platform: "traffic",   type: "Traffic",     name: "Website Traffic | Google Search Referral | Max 500K",                      rate: 5.87,   min: minQty(5.87, 200),    max: 500000,      time: "72h",    refill: false, badges: ["recommended"] },

  // ── Spotify ────────────────────────────────────────────────
  { id: 50001, platform: "spotify",   type: "Plays",       name: "Spotify Plays | USA Accounts | Max 1M",                                    rate: 0.66,   min: minQty(0.66, 1000),   max: 1000000,     time: "6h",     refill: false, badges: ["recommended"] },
  { id: 50002, platform: "spotify",   type: "Followers",   name: "Spotify Artist Followers | Max 100K | Instant",                            rate: 4.40,   min: minQty(4.40, 200),    max: 100000,      time: "2h",     refill: false, badges: ["fast"] },
  { id: 50003, platform: "spotify",   type: "Plays",       name: "Spotify Monthly Listeners | Max 500K | Legit",                             rate: 1.47,   min: minQty(1.47, 500),    max: 500000,      time: "24h",    refill: false, badges: ["hq"] },

  // ── Telegram ──────────────────────────────────────────────
  { id: 60001, platform: "telegram",  type: "Members",     name: "Telegram Channel Members | Real | Max 500K",                               rate: 4.77,   min: minQty(4.77, 200),    max: 500000,      time: "3h",     refill: false, badges: ["real"] },
  { id: 60002, platform: "telegram",  type: "Views",       name: "Telegram Post Views | Max 10M | Instant",                                  rate: 0.07,   min: minQty(0.07, 1000),   max: 10000000,    time: "10 min", refill: false, badges: ["fast"] },
  { id: 60003, platform: "telegram",  type: "Members",     name: "Telegram Group Members | Targeted | Max 200K",                             rate: 7.34,   min: minQty(7.34, 200),    max: 200000,      time: "4h",     refill: false, badges: ["hq"] },
];