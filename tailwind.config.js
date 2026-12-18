/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        page: "#FFFFFF",
        paper: "#F5F3EF",
        card: "#FFFFFF",
        ink: {
          DEFAULT: "#111111",
          muted: "#57575F",
          light: "#82828C",
        },
        border: {
          hairline: "#E5E2DC",
          subtle: "#EAE7E1",
          strong: "#DFDCD5",
        },
        accent: {
          DEFAULT: "#EA580C",
          hover: "#C2410C",
          muted: "rgba(234, 88, 12, 0.12)",
        },
      },
      fontFamily: {
        serif: ['"Instrument Serif"', '"Newsreader"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'ambient': '0 16px 40px -16px rgba(0, 0, 0, 0.08)',
        'lift': '0 20px 48px -12px rgba(0, 0, 0, 0.12)',
      }
    },
  },
  plugins: [],
}
