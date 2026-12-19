/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#F5F7FC",
        lavender: {50:"#F1F4FC",100:"#E8EDFA",200:"#D8E1F7",300:"#BBC9F0",400:"#899BE2"},
        plum: {950:"#191A35",900:"#252748",800:"#32365C",700:"#414776"},
        brand: {DEFAULT:"#5865D9",strong:"#4653C2",soft:"#8B83E8",muted:"rgba(88,101,217,0.10)"},
        coral: {DEFAULT:"#8B83E8",strong:"#4653C2",soft:"#BBC9F0",pale:"#E8EDFA"},
        peach: "#EEF3FC",
        mint: {DEFAULT:"#159A73",soft:"#5FC9A7",pale:"#CBEFE1"},
        page: "#FFFFFF",
        paper: "#F5F3EF",
        card: "#FFFFFF",
        ink: {DEFAULT:"#23243B",muted:"#626781",light:"#858AA3"},
        border: {hairline:"#E2E6F1",subtle:"#EBEEF6",strong:"#CCD4E8"},
        accent: {DEFAULT:"#4653C2",hover:"#3945AE",muted:"rgba(70,83,194,0.12)"},
      },
      fontFamily: {
        display: ['Inter','"Inter Tight"','system-ui','sans-serif'],
        serif: ['"Instrument Serif"','"Newsreader"','Georgia','serif'],
        sans: ['Inter','"Inter Tight"','system-ui','sans-serif'],
        mono: ['"JetBrains Mono"','monospace'],
      },
      boxShadow: {
        ambient: "0 14px 36px -16px rgba(37,39,72,0.16)",
        lift: "0 24px 52px -18px rgba(41,23,71,0.26)",
        pop: "0 12px 30px -10px rgba(88,101,217,0.45)",
        card: "0 10px 28px -14px rgba(41,23,71,0.18)",
      },
      borderRadius: { bento: "1.4rem" },
    },
  },
  plugins: [],
}
