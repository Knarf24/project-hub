// Edit this file to customise the site. Everything else updates itself from GitHub.
window.SHOWCASE_CONFIG = {
  githubUser: "Knarf24",
  ownerName: "Frank Ncube",
  siteTitle: "Frank's Project Hub",
  tagline: "My projects, on the shelves of one treehouse. Search for something, or pick a room.",
  portfolioUrl: "https://frank-ncube-portfolio.vercel.app",
  // Where "Back to the train" goes: the treehouse stop on the classic portfolio.
  trainUrl: "https://frank-ncube-portfolio.vercel.app/classic#treehouse",

  // The rooms of the treehouse, from the top down. A project goes on the first
  // floor that has one of its topics, so new repos find a shelf by themselves.
  // The floor marked "fallback" takes everything else. To choose a floor by hand,
  // set "room" in overrides below, or in extra-projects.json.
  // "floor" is how far down the painting that room is, from 0 (top) to 1 (bottom).
  rooms: [
    { id: "observatory", name: "Observatory", about: "Forecasts, predictions and data", floor: 0.14,
      topics: ["machine-learning", "time-series", "time-series-forecasting", "sentiment-analysis", "collaborative-filtering", "deep-learning", "data-science", "data", "analytics", "weather", "nsf"] },
    { id: "library", name: "Library", about: "Shops, games and new arrivals", floor: 0.32, fallback: true, topics: [] },
    { id: "workshop", name: "Workshop", about: "Cameras, sensors and safety", floor: 0.5,
      topics: ["computer-vision", "computer-vision-opencv", "opencv", "mediapipe", "object-detection", "face-recognition", "hand-gesture-recognition", "ocr", "ocr-python", "robotics", "iot"] },
    { id: "radio", name: "Radio room", about: "Voices, AI helpers and working together", floor: 0.68,
      topics: ["speech-recognition", "text-to-speech", "translation", "webrtc", "collaboration", "mcp", "chatbot", "agent", "rag", "claude-api", "gemini", "developer-tools", "automation"] }
  ],

  // Screenshots for the picture frames, keyed by repo name. A repo without one
  // shows its GitHub preview picture.
  images: {
    "brain-games-arcade": "images/apps/brain-games-arcade.webp",
    "brand-monitor": "images/apps/brand-monitor.webp",
    "business-card-scanner": "images/apps/business-card-scanner.webp",
    "driver-drowsiness-alert": "images/apps/driver-drowsiness-alert.webp",
    "face-attendance": "images/apps/face-attendance.webp",
    "gesture-kiosk": "images/apps/gesture-kiosk.webp",
    "movie-recommender": "images/apps/movie-recommender.webp",
    "potluck": "images/apps/potluck.webp",
    "research-compass": "images/apps/research-compass.webp",
    "safe-entry-checkpoint": "images/apps/safe-entry-checkpoint.webp",
    "security-watch": "images/apps/security-watch.webp",
    "ship-log": "images/apps/ship-log.webp",
    "shopaccess-ai": "images/apps/shopaccess-ai.webp",
    "smart-crosswalk-monitor": "images/apps/smart-crosswalk-monitor.webp",
    "stock-signal": "images/apps/stock-signal.webp",
    "support-triangle-agent": "images/apps/support-triangle-agent.webp",
    "trafficflow": "images/apps/trafficflow.webp",
    "voice-helper": "images/apps/voice-helper.webp",
    "weather-brief": "images/apps/weather-brief.webp"
  },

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
    "trafficflow": { title: "TrafficFlow" },
    "support-triangle-agent": { title: "Support Triage Agent" },
    "shopaccess-ai": { title: "ShopAccess AI" },
    "streetwise-offer-ai": { title: "Streetwise Offer AI", room: "library" },
    "research-compass": { demo: "https://research-compass.studentlabs.me" },
    "weather-brief": {
      room: "observatory",
      description: "Daily weather and air-quality brief: live forecast, rain chances and a real EPA air-quality score for any city, written in Python and run in your browser.",
      demo: "https://knarf24.github.io/weather-brief/"
    }
  }
};
