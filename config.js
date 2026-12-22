// Edit this file to customise the site. Everything else updates itself from GitHub.
window.SHOWCASE_CONFIG = {
  githubUser: "Knarf24",
  ownerName: "Frank Ncube",
  siteTitle: "Frank's Project Hub",
  tagline: "Everything I've built, in one place. Click any card to try the live demo.",
  portfolioUrl: "https://frank-ncube-portfolio.vercel.app",

  // Repos that have a case-study page on the portfolio, keyed by repo name.
  // Each card for one of these gets a "Case study" button. Paths are added to portfolioUrl.
  // Projects in extra-projects.json use their own "caseStudy" field instead.
  caseStudies: {
    "trafficflow": "/apps/trafficflow",
    "research-compass": "/apps/research-compass",
    "stock-signal": "/apps/stock-signal",
    "movie-recommender": "/apps/movie-recommender",
    "weather-brief": "/apps/weather-brief",
    "brand-monitor": "/apps/brand-monitor",
    "security-watch": "/apps/security-watch",
    "brain-games-arcade": "/apps/brain-games-arcade",
    "business-card-scanner": "/apps/business-card-scanner",
    "driver-drowsiness-alert": "/apps/driver-drowsiness-alert",
    "face-attendance": "/apps/face-attendance",
    "gesture-kiosk": "/apps/gesture-kiosk",
    "safe-entry-checkpoint": "/apps/safe-entry-checkpoint",
    "smart-crosswalk-monitor": "/apps/smart-crosswalk-monitor",
    "voice-helper": "/apps/voice-helper",
    "lifemap-ai": "/apps/lifemap-ai",
    "ship-log": "/apps/ship-log",
    "potluck": "/apps/potluck",
    "shopaccess-ai": "/projects/shopaccess-ai",
    "support-triangle-agent": "/projects/triage360",
    "streetwise-offer-ai": "/projects/streetwise"
  },

  // Repos that never appear on the site (the profile README repo is always hidden).
  // You can also hide a repo by adding the topic "hide-from-showcase" to it on GitHub.
  exclude: ["frank-ncube-portfolio", "project-hub", "Knarf24.github.io", "lifemap-ai"], // lifemap-ai has a fuller card in extra-projects.json

  // Add the topic "featured" to a repo on GitHub to pin it to the top.
  // Optional per-project overrides, keyed by repo name:
  // "shopaccess-ai": { title: "ShopAccess AI", demo: "https://...", category: "AI" }
  overrides: {
    "support-triangle-agent": { title: "Support Triage Agent" },
    "shopaccess-ai": { title: "ShopAccess AI" },
    "streetwise-offer-ai": { title: "Streetwise Offer AI" },
    "research-compass": { demo: "https://research-compass.studentlabs.me" },
    "weather-brief": {
      description: "Daily weather and air-quality brief: live forecast, rain chances and a real EPA air-quality score for any city, written in Python and run in your browser.",
      demo: "https://knarf24.github.io/weather-brief/"
    }
  }
};
