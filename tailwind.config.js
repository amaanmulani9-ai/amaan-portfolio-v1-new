/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#080505",
        ember: "#140708",
        garnet: "#2A0D11",
        crimson: "#7A0F18",
        scarlet: "#B3131B",
        paper: "#F4EBE7",
        haze: "rgba(244, 235, 231, 0.72)",
        line: "rgba(244, 235, 231, 0.1)"
      },
      fontFamily: {
        display: ["'Bebas Neue'", "sans-serif"],
        sans: ["'DM Sans'", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 40px rgba(179, 19, 27, 0.35)",
        card: "0 24px 80px rgba(0, 0, 0, 0.32)"
      },
      backgroundImage: {
        "radial-red":
          "radial-gradient(circle at center, rgba(179, 19, 27, 0.18), transparent 70%)"
      }
    }
  },
  plugins: []
};
