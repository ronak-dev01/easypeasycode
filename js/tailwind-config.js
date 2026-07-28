// Tailwind CDN configuration — utility-class tokens used across every page.
// Custom component styles (glass cards, buttons, nav states, etc.) live in css/style.css instead.
tailwind.config = {
  theme: {
    extend: {
      colors: {
        "luxury-white": "#FFFFFF",
        "background": "#f7f9fb",
        "on-surface": "#191c1e",
        "on-surface-variant": "#43474d",
        "primary": "#000f22",
        "primary-container": "#0a2540",
        "secondary": "#4a3ee6",
        "slate-text": "#475569",
        "sky-blue": "#BAE6FD",
        "mint-glow": "#D1FAE5",
        "outline": "#74777e",
        "outline-variant": "#c4c6ce",
        "surface-container-low": "#f2f4f6",
        "error": "#ba1a1a"
      },
      borderRadius: {
        DEFAULT: "0.25rem",
        lg: "0.5rem",
        xl: "0.75rem",
        full: "9999px"
      },
      spacing: {
        "margin-desktop": "64px",
        "margin-mobile": "20px",
        "gutter": "32px",
        "container-max": "1280px"
      },
      fontFamily: {
        display: ["Plus Jakarta Sans"],
        body: ["Plus Jakarta Sans"],
        code: ["Geist"]
      },
      fontSize: {
        display: ["72px", { lineHeight: "1.1", letterSpacing: "-0.04em", fontWeight: "800" }],
        "display-mobile": ["32px", { lineHeight: "1.2", letterSpacing: "-0.02em", fontWeight: "700" }],
        "body-lg": ["18px", { lineHeight: "1.6", fontWeight: "400" }],
        "headline-lg": ["48px", { lineHeight: "1.2", letterSpacing: "-0.02em", fontWeight: "700" }],
        "headline-lg-mobile": ["32px", { lineHeight: "1.2", letterSpacing: "-0.02em", fontWeight: "700" }],
        "headline-md": ["32px", { lineHeight: "1.3", letterSpacing: "-0.01em", fontWeight: "600" }],
        "body-md": ["16px", { lineHeight: "1.6", fontWeight: "400" }]
      }
    }
  }
};
