import type { CareerTrack, JobPortal } from "../types";

/* Entri tambahan 19 Desember 2026. Semuanya portal atau program resmi,
   bukan lowongan aktif. Tanpa tenggat karena tidak ada tenggat yang
   terverifikasi dari sumber pada tanggal ditemukan. */

type PortalSeed = [string, string, string, JobPortal["category"], "portal" | "program", string, string[]];

const PORTAL_SEEDS: PortalSeed[] = [
  ["p-arc-dev", "Arc.dev", "https://arc.dev", "Freelance Global", "portal", "Portal kerja remote untuk developer. Cocok untuk jalur frontend setelah portofolio dan Inggris lisan siap, cek syarat pengalamannya di situs resmi.", ["remote", "frontend"]],
  ["p-wellfound", "Wellfound", "https://wellfound.com/jobs", "Freelance Global", "portal", "Lowongan startup global. Cocok untuk mencari peran frontend atau magang startup, saring yang menerima pelamar Indonesia.", ["startup", "remote"]],
  ["p-yc-jobs", "Y Combinator Jobs", "https://www.ycombinator.com/jobs", "AI & Remote Tech", "portal", "Lowongan startup Y Combinator. Bahan riset standar portofolio dan peran yang dicari startup teknologi.", ["startup", "teknologi"]],
  ["p-remotive", "Remotive", "https://remotive.com/remote-jobs", "Freelance Global", "portal", "Agregator kerja remote pilihan. Cocok dipantau berkala untuk peran frontend dan support teknis.", ["remote"]],
  ["p-himalayas", "Himalayas", "https://himalayas.app/jobs", "Freelance Global", "portal", "Direktori kerja remote dengan profil perusahaan. Berguna membandingkan syarat peran frontend global.", ["remote", "frontend"]],
  ["p-working-nomads", "Working Nomads", "https://www.workingnomads.com/jobs", "Freelance Global", "portal", "Lowongan remote per kategori. Pantau kategori development dan design.", ["remote", "desain"]],
  ["p-peopleperhour", "PeoplePerHour", "https://www.peopleperhour.com", "Freelance Global", "portal", "Marketplace jasa freelance. Cocok untuk paket jasa web dan UI kecil yang terprodukkan.", ["jasa", "web"]],
  ["p-guru", "Guru", "https://www.guru.com", "Freelance Global", "portal", "Marketplace freelance global. Alternatif Upwork dan Fiverr untuk jasa web.", ["jasa", "web"]],
  ["p-karir-com", "Karir.com", "https://www.karir.com", "Mainstream Indo", "portal", "Portal lowongan Indonesia. Pantau peran frontend, IT support, dan magang di Jawa Timur.", ["indonesia", "magang"]],
  ["p-ekrut", "EKRUT", "https://www.ekrut.com", "Mainstream Indo", "portal", "Platform rekrutmen Indonesia. Lengkapi profil agar peluang yang cocok bisa datang.", ["indonesia"]],
  ["p-maganghub", "MagangHub Kemnaker", "https://maganghub.kemnaker.go.id", "Mainstream Indo", "program", "Program magang resmi Kementerian Ketenagakerjaan. Cek batch dan syarat terbaru di situs resmi.", ["magang", "pemerintah"]],
  ["p-kampus-merdeka", "Kampus Merdeka", "https://kampusmerdeka.kemdikbud.go.id", "Mainstream Indo", "program", "Program magang dan studi independen Kemendikbudristek. Relevan untuk mahasiswa semester akhir, cek status program terbaru.", ["magang", "mahasiswa"]],
  ["p-bangkit", "Bangkit Academy", "https://grow.google/intl/id_id/bangkit/", "AI & Remote Tech", "program", "Program pelatihan teknologi Google dan mitra Indonesia. Jalur belajar terstruktur untuk karier teknologi.", ["pelatihan", "google"]],
  ["p-idcamp", "IDCamp Indosat", "https://idcamp.ioh.co.id", "AI & Remote Tech", "program", "Beasiswa pelatihan coding Indosat dan Dicoding. Cocok memperkuat dasar frontend dan Android.", ["beasiswa", "coding"]],
  ["p-dbs-coding-camp", "DBS Foundation Coding Camp", "https://www.dbs.com/spark/index/id_id/site/codingcamp/index.html", "AI & Remote Tech", "program", "Program pelatihan coding DBS Foundation dan Dicoding. Cek batch terbaru di situs resmi.", ["pelatihan", "coding"]],
  ["p-apple-academy", "Apple Developer Academy Indonesia", "https://developeracademy.apps.binus.ac.id", "AI & Remote Tech", "program", "Akademi pengembangan aplikasi Apple di Indonesia. Relevan dengan pengalaman Flutter dan minat mobile.", ["mobile", "pelatihan"]],
  ["p-devpost", "Devpost", "https://devpost.com/hackathons", "Underground & Komunitas", "program", "Direktori hackathon global. Cara membangun bukti proyek dan jaringan dalam waktu singkat.", ["hackathon", "lomba"]],
  ["p-kaggle-competitions", "Kaggle Competitions", "https://www.kaggle.com/competitions", "AI & Remote Tech", "program", "Kompetisi data dan machine learning. Relevan dengan TA dan jalur data, mulai dari kompetisi pemula.", ["data", "lomba"]],
  ["p-prolific", "Prolific", "https://www.prolific.com/participants", "AI & Remote Tech", "portal", "Platform riset partisipan akademik. Cek ketersediaan untuk Indonesia dan syarat akun di situs resmi.", ["riset", "survei"]],
  ["p-usertesting", "UserTesting", "https://www.usertesting.com/get-paid-to-test", "Freelance Global", "portal", "Platform uji pengguna berbayar. Cocok dengan minat UI, cek ketersediaan wilayah sebelum berharap.", ["user testing", "ui"]],
  ["p-appen", "Appen", "https://appen.com/jobs", "AI & Remote Tech", "portal", "Proyek data dan evaluasi AI. Alternatif jalur AI annotation, cek proyek yang membuka Indonesia.", ["ai", "data"]],
  ["p-telus-ai", "TELUS Digital AI", "https://www.telusdigital.com/careers", "AI & Remote Tech", "portal", "Peran data dan evaluasi AI global. Pantau posisi remote yang menerima Indonesia.", ["ai", "remote"]],
  ["p-mercor", "Mercor", "https://www.mercor.com", "AI & Remote Tech", "portal", "Platform talenta untuk proyek AI. Relevan untuk evaluasi kode dan domain, cek syaratnya di situs resmi.", ["ai", "evaluasi"]],
  ["p-tiktok-affiliate", "TikTok Shop Affiliate", "https://seller-id.tiktok.com", "Freelance Lokal", "program", "Program affiliate TikTok Shop Indonesia. Jalur affiliate manual yang sedang dibangun, ikuti aturan konten orisinal.", ["affiliate", "tiktok"]],
  ["p-shopee-affiliate", "Shopee Affiliate Program", "https://affiliate.shopee.co.id", "Freelance Lokal", "program", "Program affiliate Shopee Indonesia. Alternatif monetisasi konten produk selain TikTok.", ["affiliate", "konten"]],
  ["p-amazon-associates", "Amazon Associates", "https://affiliate-program.amazon.com", "Freelance Global", "program", "Program affiliate Amazon untuk blog luar negeri. Daftar hanya setelah ada klik keluar nyata dari blog.", ["affiliate", "blog"]],
  ["p-adsterra", "Adsterra Publisher", "https://adsterra.com/publishers", "Freelance Global", "program", "Jaringan iklan publisher untuk blog. Mulai dari format native dan banner, hindari popunder bersama AdSense.", ["blog", "iklan"]],
  ["p-adsense", "Google AdSense", "https://adsense.google.com/start", "Freelance Global", "program", "Program iklan Google untuk blog. Butuh konten orisinal dan kepatuhan kebijakan.", ["blog", "iklan"]],
  ["p-meta-monetization", "Meta Content Monetization", "https://www.facebook.com/business/help", "Freelance Global", "program", "Pintu resmi monetisasi konten Facebook. Bangun page dengan konten orisinal, bukan unggahan ulang.", ["facebook", "konten"]],
  ["p-adobe-stock-contributor", "Adobe Stock Contributor", "https://contributor.stock.adobe.com", "Freelance Global", "program", "Portal kontributor microstock Adobe. Pisahkan file AI dan file asli sesuai aturan platform.", ["microstock", "aset"]],
  ["p-shutterstock-contributor", "Shutterstock Contributor", "https://submit.shutterstock.com", "Freelance Global", "program", "Portal kontributor microstock Shutterstock. Metadata rapi menentukan peluang ditemukan pembeli.", ["microstock", "aset"]],
  ["p-freepik-contributor", "Freepik Contributor", "https://contributor.freepik.com", "Freelance Global", "program", "Portal kontributor Freepik. Cocok untuk aset vektor dan ilustrasi dari file yang sudah ada.", ["microstock", "vektor"]],
  ["p-pond5", "Pond5 Contributor", "https://www.pond5.com/sell-stock-footage", "Freelance Global", "program", "Marketplace footage dan aset kreatif. Jalur microstock video bila file tersedia.", ["microstock", "video"]],
  ["p-creative-market", "Creative Market", "https://creativemarket.com/sell", "Freelance Global", "program", "Marketplace produk digital desain. Cocok untuk template UI dan aset presentasi.", ["produk digital", "desain"]],
  ["p-etsy-digital", "Etsy Digital Downloads", "https://www.etsy.com/sell", "Freelance Global", "program", "Marketplace produk digital global. Template dan planner bisa jadi eksperimen Income Lab.", ["produk digital", "template"]],
  ["p-gumroad", "Gumroad", "https://gumroad.com", "Freelance Global", "program", "Platform jualan produk digital mandiri. Cocok menguji template tanpa membangun toko sendiri.", ["produk digital"]],
  ["p-lpdp", "LPDP", "https://lpdp.kemenkeu.go.id", "Mainstream Indo", "program", "Beasiswa LPDP Kementerian Keuangan. Bahan perencanaan studi lanjut setelah lulus, cek jadwal resmi tiap batch.", ["beasiswa", "studi"]],
  ["p-beasiswa-unggulan", "Beasiswa Unggulan", "https://beasiswaunggulan.kemdikbud.go.id", "Mainstream Indo", "program", "Beasiswa Unggulan Kemendikbudristek. Cek syarat dan jadwal di situs resmi.", ["beasiswa"]],
  ["p-xl-future-leaders", "XL Future Leaders", "https://xlfutureleaders.com", "Mainstream Indo", "program", "Program kepemimpinan mahasiswa XL Axiata. Relevan dengan pengalaman fasilitator.", ["kepemimpinan", "mahasiswa"]],
  ["p-google-developers-id", "Google Developer Groups Indonesia", "https://gdg.community.dev", "Underground & Komunitas", "program", "Komunitas developer Google, termasuk chapter kota di Indonesia. Tempat belajar dan jaringan, sejalan pengalaman fasilitator Arcade.", ["komunitas", "google"]],
];

export const NEW_PORTALS: JobPortal[] = PORTAL_SEEDS.map(([id, name, url, category, kind, strategicNote, tags]) => ({
  id,
  name,
  url,
  category,
  kind,
  strategicNote,
  tags,
  isBookmarked: false,
  checkCount: 0,
  verification: "belum",
  discoveredAt: "2026-12-19",
}));

type TrackSeed = [string, string, CareerTrack["category"], string, string, string[], string[], string[], string];

const TRACK_SEEDS: TrackSeed[] = [
  ["c9", "Frontend dan UI Engineer", "High-Value Freelance", "Membangun antarmuka web yang cepat, rapi, dan terasa premium, dari bukti King Ardli Room, Six of Us, dan Calm Trading.", "https://roadmap.sh/frontend", ["King Ardli Room", "Six of Us", "Calm Trading"], ["Rapikan studi kasus proyek", "Kuasai TypeScript dan pengujian dasar", "Latihan penjelasan proyek"], ["Bukti proyek live", "README rapi", "Demo dua menit"], "Jangan melamar peran senior sebelum bukti dan dasar teknis cukup."],
  ["c10", "Flutter Mobile Developer", "High-Value Freelance", "Mengembangkan aplikasi mobile lintas platform dari pengalaman StressSight.", "https://docs.flutter.dev", ["StressSight"], ["Selesaikan satu aplikasi sampai rilis uji", "Pelajari state management dan pengujian widget"], ["Aplikasi bisa didemokan", "Catatan arsitektur"], "Jangan menjanjikan rilis Play Store sebelum uji perangkat nyata."],
  ["c11", "UI/UX Designer Produk Digital", "High-Value Freelance", "Merancang antarmuka berbasis riset pola asli dan taste yang terus dilatih.", "https://www.nngroup.com", ["Knowledge Corner", "StressSight UI"], ["Buat studi kasus desain", "Latihan bedah produk asli per komponen"], ["Studi kasus sebelum dan sesudah", "Alasan keputusan desain"], "Portofolio tanpa alasan keputusan terlihat seperti galeri gambar."],
  ["c12", "Content Creator Affiliate", "Quick Cash", "Konten produk orisinal untuk TikTok dan Facebook dengan tracking hasil yang jujur.", "https://seller-id.tiktok.com", ["Affiliate TikTok manual"], ["Kunci niche produk", "Format video berulang", "Catat klik dan penjualan"], ["Antrean konten", "Catatan hasil"], "Hindari klaim produk berlebihan dan unggahan ulang."],
  ["c13", "Blog SEO dan Affiliate Luar Negeri", "High-Value Freelance", "Blog bahasa Inggris dengan konten orisinal, diagram, dan kalkulator sebagai nilai tambah.", "https://developers.google.com/search", ["Riset niche blog"], ["Pilih satu niche", "Terbit enam sampai delapan konten orisinal", "Pasang analitik"], ["Artikel terindeks", "Impresi pencarian naik"], "Konten AI massal tanpa nilai tambah berisiko diturunkan Google."],
  ["c14", "Microstock Contributor", "Quick Cash", "Mengunggah aset dari file yang sudah ada dengan metadata rapi dan otomasi antrean.", "https://contributor.stock.adobe.com", ["Extension microstock"], ["Rapikan metadata", "Pisahkan file AI dan asli", "Jadwal unggah mingguan"], ["Portofolio aset live", "Catatan unduhan"], "Ikuti aturan AI tiap platform, jangan campur tanpa label."],
  ["c15", "Fasilitator dan Community Educator", "Community & Web3", "Memfasilitasi belajar teknologi dari pengalaman Arcade dan Pijak.", "https://gdg.community.dev", ["Fasilitator Arcade", "Fasilitator Pijak"], ["Dokumentasikan sesi", "Kumpulkan testimoni", "Buat materi ajar ringkas"], ["Catatan sesi", "Testimoni peserta"], "Jangan mengarang jumlah peserta atau dampak."],
  ["c16", "QA Tester dan User Research Assistant", "AI & Data", "Menguji produk dan mencatat temuan dengan rapi, pintu masuk industri yang realistis.", "https://www.usertesting.com/get-paid-to-test", ["Pengujian StressSight"], ["Latihan menulis laporan bug", "Pelajari dasar pengujian manual"], ["Contoh laporan bug", "Checklist uji"], "Laporan tanpa langkah reproduksi sulit ditindaklanjuti."],
  ["c17", "Data Visualization Creator", "AI & Data", "Cerita data visual dan peta dari data publik untuk konten dan blog.", "https://ourworldindata.org", ["Earth in Charts"], ["Buat sepuluh visual orisinal", "Cantumkan sumber data"], ["Galeri visual", "Sumber tercantum"], "Jangan memelintir skala grafik demi dramatis."],
  ["c18", "Technical Writer dan Dokumentasi Produk", "Corporate Industri", "Menulis panduan dan dokumentasi yang jelas untuk produk teknologi.", "https://developers.google.com/tech-writing", ["Dokumentasi proyek"], ["Tulis panduan proyek sendiri", "Pelajari gaya dokumentasi Google"], ["Contoh dokumentasi", "Panduan pengguna"], "Dokumentasi harus diuji ke pembaca nyata."],
];

export const NEW_CAREER_TRACKS: CareerTrack[] = TRACK_SEEDS.map(([id, title, category, frontSummary, url, highlightPortfolio, entryTactics, targetEntities, warningRedFlags]) => ({
  id,
  title,
  category,
  matchScore: 0,
  incomeTier: "",
  targetEntities,
  frontSummary,
  highlightPortfolio,
  entryTactics,
  warningRedFlags,
  urgencyLevel: "Strategic",
  kind: "program",
  url,
  verification: "belum",
  discoveredAt: "2026-12-19",
}));
