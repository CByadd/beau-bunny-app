export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      "colors": {
        "custom-orange": "#FF9F1C",
        "custom-orange-light": "#FFCF8D",
        "custom-orange-dark": "#CC7F16",
        "outline": "#737780",
        "secondary": "#FF9F1C",
        "primary": "#002546",
        "on-tertiary-container": "#e98e00",
        "on-tertiary": "#ffffff",
        "outline-variant": "#c3c6d0",
        "inverse-on-surface": "#f1f0f4",
        "surface-container-low": "#f4f3f7",
        "surface-container": "#eeedf2",
        "tertiary-container": "#563100",
        "on-secondary-fixed": "#3f0015",
        "primary-fixed": "#d3e4ff",
        "primary-container": "#0d3b66",
        "surface-container-high": "#e8e8ec",
        "surface-tint": "#3a608d",
        "on-tertiary-fixed-variant": "#683d00",
        "on-tertiary-fixed": "#2c1700",
        "tertiary-fixed": "#ffdcbc",
        "secondary-container": "#FFB84D",
        "tertiary-fixed-dim": "#ffb86b",
        "on-primary-container": "#81a6d7",
        "on-secondary-container": "#4D2D00",
        "background": "#f9f9fd",
        "on-surface-variant": "#42474f",
        "surface-variant": "#e2e2e6",
        "on-primary-fixed": "#001c38",
        "on-surface": "#1a1c1f",
        "secondary-fixed-dim": "#ffb2be",
        "inverse-primary": "#a4c9fc",
        "on-background": "#1a1c1f",
        "primary-fixed-dim": "#a4c9fc",
        "inverse-surface": "#2f3034",
        "secondary-fixed": "#ffd9de",
        "on-secondary-fixed-variant": "#792d3f",
        "surface-dim": "#dadade",
        "tertiary": "#381e00",
        "on-primary-fixed-variant": "#204874",
        "on-primary": "#ffffff",
        "surface-container-lowest": "#ffffff",
        "error-container": "#ffdad6",
        "on-error-container": "#93000a",
        "on-secondary": "#ffffff",
        "surface-container-highest": "#e2e2e6",
        "error": "#ba1a1a",
        "surface-bright": "#f9f9fd",
        "surface": "#f9f9fd",
        "on-error": "#ffffff"
      },
      "borderRadius": {
        "DEFAULT": "1rem",
        "lg": "2rem",
        "xl": "3rem",
        "full": "9999px"
      },
      "spacing": {
        "container-max": "1280px",
        "margin-desktop": "64px",
        "section-gap": "120px",
        "gutter": "24px",
        "margin-mobile": "20px",
        "unit": "8px"
      },
      "fontFamily": {
        "label-md": ["Hanken Grotesk"],
        "display-lg": ["Plus Jakarta Sans"],
        "body-md": ["Plus Jakarta Sans"],
        "headline-lg-mobile": ["Plus Jakarta Sans"],
        "headline-lg": ["Plus Jakarta Sans"],
        "body-lg": ["Plus Jakarta Sans"],
        "headline-md": ["Plus Jakarta Sans"]
      },
      "fontSize": {
        "label-md": ["14px", { "lineHeight": "1.4", "letterSpacing": "0.05em", "fontWeight": "600" }],
        "display-lg": ["56px", { "lineHeight": "1.1", "letterSpacing": "-0.02em", "fontWeight": "800" }],
        "body-md": ["16px", { "lineHeight": "1.6", "fontWeight": "400" }],
        "headline-lg-mobile": ["32px", { "lineHeight": "1.2", "fontWeight": "700" }],
        "headline-lg": ["40px", { "lineHeight": "1.2", "fontWeight": "700" }],
        "body-lg": ["18px", { "lineHeight": "1.6", "fontWeight": "400" }],
        "headline-md": ["24px", { "lineHeight": "1.3", "fontWeight": "600" }]
      }
    }
  },
  plugins: [
    require('@tailwindcss/container-queries'),
    require('@tailwindcss/forms')
  ]
}
