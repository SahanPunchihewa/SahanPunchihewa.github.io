/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Geist", "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      keyframes: {
        // gentle breathing of the glow behind the profile photo
        glow: {
          "0%, 100%": { opacity: "0.7", transform: "scale(0.97)" },
          "50%": { opacity: "1", transform: "scale(1.03)" },
        },
        // a band of light sweeping across the photo, then a pause
        sheen: {
          "0%": { backgroundPosition: "150% 0" },
          "35%, 100%": { backgroundPosition: "-50% 0" },
        },
      },
      animation: {
        glow: "glow 5s ease-in-out infinite",
        sheen: "sheen 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
