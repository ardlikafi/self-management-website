/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#F6F8FD",
        lavender: {50:"#F6F8FD",100:"#EEF2FF",200:"#E5E9F2",300:"#C9D4FF",400:"#7E93FF"},
        plum: {950:"#111827",900:"#111827",800:"#1B2A4A",700:"#34406B"},
        brand: {DEFAULT:"#2447F9",strong:"#1D38C7",soft:"#3D58FF",muted:"rgba(36,71,249,0.10)"},
        coral: {DEFAULT:"#F27474",strong:"#D94F4F",soft:"#F6B8B8",pale:"#FDECEC"},
        peach: "#FDECEC",
        mint: {DEFAULT:"#159A73",soft:"#5FC9A7",pale:"#CBEFE1"},
        page: "#FFFFFF",
        paper: "#F6F8FD",
        card: "#FFFFFF",
        ink: {DEFAULT:"#212529",muted:"#34364A",light:"#6B7280"},
        border: {hairline:"#E5E9F2",subtle:"#EEF2FF",strong:"#C9D4FF"},
        accent: {DEFAULT:"#2447F9",hover:"#1D38C7",muted:"rgba(36,71,249,0.12)"},
      },
      fontFamily: {
        display: ['Poppins','system-ui','sans-serif'],
        serif: ['Poppins','system-ui','sans-serif'],
        sans: ['Poppins','system-ui','sans-serif'],
        mono: ['"JetBrains Mono"','monospace'],
      },
      boxShadow: {
        ambient: "0 14px 36px -16px rgba(17,24,39,0.16)",
        lift: "0 24px 52px -18px rgba(17,24,39,0.26)",
        pop: "0 12px 30px -10px rgba(36,71,249,0.45)",
        card: "0 10px 28px -14px rgba(17,24,39,0.18)",
      },
      borderRadius: { bento: "1.4rem" },
    },
  },
  plugins: [],
}
