import type { KnowledgeCategory, KnowledgeSite } from "../types";

export const KNOWLEDGE_CATEGORIES: { id: KnowledgeCategory; no: string; title: string; desc: string }[] = [
  { id: "uiux", no: "01", title: "Referensi UI/UX", desc: "Layar produk asli dan pola per komponen, bukan katalog konsep." },
  { id: "components", no: "02", title: "Components", desc: "Design system dan pustaka komponen dengan aturan tertulisnya." },
  { id: "coding", no: "03", title: "Coding", desc: "Dokumentasi dan peta belajar buat ngoding sehari-hari." },
  { id: "umum", no: "04", title: "Knowledge Umum", desc: "Prinsip dan riset di balik keputusan desain dan produk." },
  { id: "unik", no: "05", title: "Unik", desc: "Situs eksperimen, alat kreatif, dan tes taste buat mengenal selera sendiri." },
];

type Seed = [string, string, string, "gratis" | "sebagian-berbayar", KnowledgeCategory, ("featured" | "new")?];

const SEEDS: Seed[] = [
  ["Field Guide to Web Design", "https://web-design-guide-lilac.vercel.app/#habits", "Panduan lapangan desain web: vibe-coded signature yang membuat halaman terasa hasil AI, dan what designers actually do sebagai gantinya.", "gratis", "uiux", "featured"],
  ["Mobbin", "https://mobbin.com", "Layar aplikasi dan web asli yang sudah rilis, bisa difilter per elemen seperti Progress Indicator.", "sebagian-berbayar", "uiux"],
  ["Refero", "https://refero.design", "Layar produk asli web dan iOS dengan filter komponen, mirip Mobbin.", "sebagian-berbayar", "uiux"],
  ["Component Gallery", "https://component.gallery", "Komponen UI dari banyak design system asli, dikelompokkan per jenis dan namanya.", "gratis", "uiux"],
  ["UX Patterns for Developers", "https://uxpatterns.dev", "Pola komponen lengkap dengan kapan dipakai dan kapan jangan.", "gratis", "uiux"],
  ["SaaSFrame", "https://saasframe.io", "Dashboard dan layar SaaS asli per kategori: dashboard, onboarding, settings.", "sebagian-berbayar", "uiux"],
  ["Web Awesome", "https://webawesome.com", "Komponen web siap pakai, tempat kamu menemukan Progress Ring.", "sebagian-berbayar", "components"],
  ["shadcn/ui", "https://ui.shadcn.com", "Komponen React yang kodenya jadi milikmu, bukan dependensi terkunci.", "gratis", "components"],
  ["Radix", "https://radix-ui.com", "Primitif komponen aksesibel tanpa gaya, fondasi banyak design system.", "gratis", "components"],
  ["Geist", "https://vercel.com/geist", "Design system Vercel, tegas dan editorial, aturan progresnya jelas.", "gratis", "components"],
  ["Material 3", "https://m3.material.io", "Design system Google, aturan resmi komponen Android dan web.", "gratis", "components"],
  ["MDN Web Docs", "https://developer.mozilla.org", "Referensi HTML, CSS, dan JavaScript paling tepercaya.", "gratis", "coding"],
  ["web.dev", "https://web.dev", "Panduan performa, aksesibilitas, dan PWA dari tim Chrome.", "gratis", "coding"],
  ["roadmap.sh", "https://roadmap.sh", "Peta jalan belajar per peran dan teknologi, dari frontend sampai DevOps.", "gratis", "coding"],
  ["TypeScript Handbook", "https://www.typescriptlang.org/docs/handbook/intro.html", "Dokumentasi resmi TypeScript, bahasa utama proyek ini.", "gratis", "coding"],
  ["GitHub Docs", "https://docs.github.com", "Dokumentasi GitHub: repo, branch, Actions, dan kolaborasi.", "gratis", "coding"],
  ["Laws of UX", "https://lawsofux.com", "Prinsip psikologi di balik layout dan interaksi, ringkas per hukum.", "gratis", "umum"],
  ["NN/g", "https://www.nngroup.com", "Riset UX Nielsen Norman Group, kenapa satu pola bekerja.", "gratis", "umum"],
  ["Refactoring UI", "https://refactoringui.com", "Tips praktis hierarki, spacing, dan warna dari pembuat Tailwind.", "sebagian-berbayar", "umum"],
  ["Internet Archive", "https://archive.org", "Arsip web, buku, dan media terbesar, termasuk Wayback Machine.", "gratis", "umum"],
  ["Supertaster Taste Test", "https://supertaster.me/tools/design-taste-test", "Tes taste 16 pilihan gambar, hasilmu Cool Colorist: cool, saturated, light, dense, plain, asymmetric, flat.", "gratis", "unik", "new"],
  ["Tandem Taste Test", "https://www.trytandem.io/tools/taste-test/", "Tes taste dari website asli, hasilmu Open Range dengan tanda layout bertumpuk dan ritme stabil.", "gratis", "unik", "new"],
  ["Congar Prism", "https://www.congar.dev/taste", "Kuis visual adaptif buat menemukan arah visual, hasilmu SOFT.", "gratis", "unik", "new"],
  ["Neal.fun", "https://neal.fun", "Eksperimen interaktif kecil yang cerdas dan menghibur.", "gratis", "unik"],
  ["The Pudding", "https://pudding.cool", "Esai visual dan jurnalisme data yang digarap seperti karya seni.", "gratis", "unik"],
  ["Radio Garden", "https://radio.garden", "Dengarkan radio langsung dari seluruh dunia lewat globe interaktif.", "gratis", "unik"],
  ["WindowSwap", "https://www.window-swap.com", "Lihat pemandangan dari jendela orang asing di berbagai negara.", "gratis", "unik"],
  ["Every Noise at Once", "https://everynoise.com", "Peta semua genre musik yang bisa dijelajahi dan didengarkan.", "gratis", "unik"],
];

export interface KnowledgeEntry extends KnowledgeSite {
  featured?: boolean;
  isNew?: boolean;
  custom?: boolean;
}

export const KNOWLEDGE_SEED: KnowledgeEntry[] = SEEDS.map(([name, url, description, access, category, flag], i) => ({
  id: `knowledge-seed-${i + 1}`,
  name,
  url,
  description,
  access,
  category,
  createdAt: "",
  featured: flag === "featured",
  isNew: flag === "new",
}));

export const domainOf = (url: string) => {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url.replace(/^https?:\/\//, "").split("/")[0];
  }
};
