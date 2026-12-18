/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#F9F7FF",
        lavender: {50:"#F4EFFF",100:"#EDE4FD",200:"#DFD0FA",300:"#C5ACF9",400:"#A87FEE"},
        plum: {950:"#1D0F33",900:"#291747",800:"#3A2257",700:"#4A2E6E"},
        brand: {DEFAULT:"#874BEC",strong:"#6D28D9",soft:"#A87FEE",muted:"rgba(135,75,236,0.10)"},
        coral: {DEFAULT:"#FF927C",strong:"#F9734F",soft:"#FFB49E",pale:"#FFE0D2"},
        peach: "#FFE0D2",
        mint: {DEFAULT:"#159A73",soft:"#5FC9A7",pale:"#CBEFE1"},
        page: "#FFFFFF",
        paper: "#F5F3EF",
        card: "#FFFFFF",
        ink: {DEFAULT:"#23143D",muted:"#6D6084",light:"#9A8FB3"},
        border: {hairline:"#E9E0F5",subtle:"#EFE8FA",strong:"#DCCBF2"},
        accent: {DEFAULT:"#EA580C",hover:"#C2410C",muted:"rgba(234,88,12,0.12)"},
      },
      fontFamily: {
        display: ['"Inter Tight"','Inter','system-ui','sans-serif'],
        serif: ['"Instrument Serif"','"Newsreader"','Georgia','serif'],
        sans: ['Inter','"Plus Jakarta Sans"','system-ui','sans-serif'],
        mono: ['"JetBrains Mono"','monospace'],
      },
      boxShadow: {
        ambient: "0 14px 36px -16px rgba(41,23,71,0.16)",
        lift: "0 24px 52px -18px rgba(41,23,71,0.26)",
        pop: "0 12px 30px -10px rgba(135,75,236,0.45)",
        card: "0 10px 28px -14px rgba(41,23,71,0.18)",
      },
      borderRadius: { bento: "1.4rem" },
    },
  },
  plugins: [],
}
