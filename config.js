// Edit this file to customise the site. Everything else updates itself from GitHub.
window.SHOWCASE_CONFIG = {
  githubUser: "Knarf24",
  ownerName: "Frank Ncube",
  siteTitle: "Frank’s project map",
  portfolioUrl: "https://frank-ncube-portfolio.vercel.app",

  // The four districts of the map. A project goes in the first district that has
  // one of its topics, so new repos find a place by themselves; the one marked
  // "fallback" takes everything else. To choose by hand, set "district" in
  // overrides below, or in extra-projects.json.
  // "label" and "lights" are positions on the painting, in percent from the left
  // and the top. Lights are used in order, oldest project first, and the last
  // few in each district are spare. A project without a light is still in the list.
  districts: [
    { id: "ai-and-data", name: "AI and data", tone: "ml", label: [20, 4.5],
      lights: [[11, 24], [19, 13], [26, 24], [34, 15], [37, 30], [26, 36], [15, 38], [43, 24], [5, 33], [31, 40], [45, 34]],
      topics: ["machine-learning", "time-series", "time-series-forecasting", "sentiment-analysis", "collaborative-filtering", "deep-learning", "data-science", "data", "analytics", "weather", "nsf", "rag", "chatbot", "agent", "ai"] },
    { id: "cameras-and-sensors", name: "Cameras and sensors", tone: "cam", label: [13, 87],
      lights: [[5, 60], [14, 55], [22, 62], [31, 53], [8, 74], [19, 75], [30, 67], [38, 61], [28, 77], [13, 66]],
      topics: ["computer-vision", "computer-vision-opencv", "opencv", "mediapipe", "object-detection", "face-recognition", "hand-gesture-recognition", "ocr", "ocr-python", "robotics", "iot"] },
    { id: "built-with-a-team", name: "Built with a team", tone: "team", label: [84, 90],
      lights: [[84, 66], [66, 84], [92, 76], [75, 74], [57, 90]],
      topics: ["hackathon", "team-project"] },
    { id: "web-products", name: "Web products", tone: "web", label: [78, 7], fallback: true,
      lights: [[62, 23], [73, 20], [83, 27], [70, 36], [91, 17], [80, 40], [66, 45], [92, 35], [60, 55]],
      topics: [] }
  ],

  // Shown first in the list, in this order. The rest follow, latest first.
  first: ["trafficflow", "etenmall", "potluck", "shopaccess-ai", "security-watch", "horizon-desk"],

  // Screenshots, keyed by repo name. A repo without one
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
  // Each of these gets a "Case study" button. Paths are added to portfolioUrl.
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
    "support-triangle-agent": "/projects/triage360"
  },

  // Repos that never appear on the site (the profile README repo is always hidden).
  // You can also hide a repo by adding the topic "hide-from-showcase" to it on GitHub.
  // lifemap-ai has a fuller entry in extra-projects.json. streetwise-offer-ai is an
  // archived prototype, kept in the portfolio's archive only.
  exclude: ["frank-ncube-portfolio", "project-hub", "Knarf24.github.io", "lifemap-ai", "streetwise-offer-ai"],

  // Add the topic "featured" to a repo on GitHub to pin it to the top.
  // Optional per-project overrides, keyed by repo name:
  // "my-repo": { title: "My App", demo: "https://...", district: "web-products" }
  overrides: {
    "trafficflow": { district: "ai-and-data" },
    "shopaccess-ai": { district: "ai-and-data" },
    "research-compass": { district: "ai-and-data", demo: "https://research-compass.studentlabs.me" },
    "weather-brief": { district: "ai-and-data", demo: "https://knarf24.github.io/weather-brief/" }
  }
};
