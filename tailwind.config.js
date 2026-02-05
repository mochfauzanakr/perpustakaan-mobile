/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx,ts,tsx}', './components/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#2563EB",   // Blue 600 — kuat, modern
          light: "#3B82F6",     // Blue 500 — lebih soft
          dark: "#1E40AF",      // Blue 800 — tegas
          foreground: "#FFFFFF"
        },

        accent: {
          DEFAULT: "#60A5FA",   // Blue 400
          light: "#93C5FD",     // Blue 300
          dark: "#1D4ED8",      // Blue 700
          foreground: "#FFFFFF"
        },

        neutral: {
          50: "#F9FAFB",
          100: "#F3F4F6",
          200: "#E5E7EB",
          300: "#D1D5DB",
          400: "#9CA3AF",
          500: "#6B7280",
          600: "#4B5563",
          700: "#374151",
          800: "#1F2937",
          900: "#111827",
        },
      },
    }
  },
  plugins: [],
};
