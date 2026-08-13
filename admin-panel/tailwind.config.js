/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#10121A",
          900: "#161923",
          800: "#1F2330",
          700: "#2B3040",
          600: "#3A4054",
        },
        paper: {
          DEFAULT: "#F6F4EE",
          100: "#FFFFFF",
          200: "#EFEBDF",
        },
        press: {
          500: "#D6394D",
          600: "#C4293A",
          700: "#A31F2E",
        },
        wire: {
          500: "#3C9270",
          600: "#2F7B5D",
        },
        amber: {
          500: "#D98B2B",
          600: "#C77E22",
        },
        ink_text: "#20232C",
        slate: {
          400: "#9AA0AC",
          500: "#7D8492",
          600: "#5B6472",
        },
        line: "#E4E0D3",
      },
      fontFamily: {
        display: ["'Source Serif 4'", "Georgia", "serif"],
        sans: ["'Inter'", "system-ui", "sans-serif"],
        mono: ["'IBM Plex Mono'", "monospace"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(16,18,26,0.06), 0 1px 0 rgba(16,18,26,0.04)",
        pop: "0 12px 32px rgba(16,18,26,0.18)",
      },
      borderRadius: {
        sm: "4px",
        DEFAULT: "6px",
        lg: "10px",
      },
    },
  },
  plugins: [],
};
