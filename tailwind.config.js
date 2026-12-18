/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#F8F6F1",
        surface: {
          DEFAULT: "#FFFDF9",
          raised: "#F1ECE3",
        },
        ink: {
          DEFAULT: "#22211F",
          muted: "#655F59",
          subtle: "#8C857D",
        },
        line: {
          DEFAULT: "#E4DDD3",
          strong: "#D8CDBE",
        },
        terracotta: {
          DEFAULT: "#B65E44",
          hover: "#9F4F37",
          soft: "rgba(182, 94, 68, 0.12)",
        },
        sage: {
          DEFAULT: "#788A75",
          soft: "rgba(120, 138, 117, 0.14)",
        },
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      borderRadius: {
        card: "16px",
        "card-lg": "20px",
      },
      boxShadow: {
        calm: "0 1px 2px rgba(34, 33, 31, 0.04)",
        "calm-hover": "0 8px 24px -8px rgba(34, 33, 31, 0.08)",
      },
    },
  },
  plugins: [],
};
