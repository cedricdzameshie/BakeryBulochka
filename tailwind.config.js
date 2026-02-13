export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        "bb-cream": "#FFF7ED",
        "bb-cocoa": "#1F1A17",
        "bb-mute": "#6B5E57",
        "bb-jam": "#8B1E3F",
        "bb-sage": "#2F5D50",
        "bb-gold": "#D4A373",
        "bb-border": "#E7D7C9",
      },
      fontFamily: {
        display: ["Playfair Display", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
