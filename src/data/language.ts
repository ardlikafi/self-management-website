export interface LanguageTool {
  id: string;
  name: string;
  url: string;
  language: string;
  skill: string;
  cost: "Gratis" | "Freemium" | "Berbayar";
  use: string;
}

export const ENGLISH_THEMES = [
  { id: "perkenalan-proyek", week: "Minggu 1", title: "Memperkenalkan diri dan proyek", detail: "Nama, latar belakang pendidikan, proyek utama, dan peran dalam proyek." },
  { id: "menjelaskan-keahlian", week: "Minggu 2", title: "Menjelaskan keahlian", detail: "Keahlian frontend, UI, Flutter, dan contoh hasil kerja yang dapat diverifikasi." },
  { id: "wawancara", week: "Minggu 3", title: "Menjawab pertanyaan wawancara", detail: "Pertanyaan umum, pengalaman proyek, kendala, dan cara penyelesaian." },
  { id: "email-profesional", week: "Minggu 4", title: "Menulis email profesional", detail: "Subjek, pembuka, isi singkat, permintaan tindak lanjut, dan penutup." },
  { id: "dokumentasi", week: "Minggu 5", title: "Membaca dokumentasi teknis", detail: "Istilah antarmuka pemrograman, instruksi pemasangan, dan pesan kesalahan." },
  { id: "brief-konten", week: "Minggu 6", title: "Memahami brief konten dan affiliate", detail: "Syarat program, ketentuan komisi, batas promosi, dan instruksi kampanye." },
];

export const ENGLISH_TOOLS: LanguageTool[] = [
  { id: "bbc-learning-english", name: "BBC Learning English", url: "https://www.bbc.co.uk/learningenglish", language: "Inggris", skill: "Mendengar dan tata bahasa", cost: "Gratis", use: "Pelajaran singkat, berita, pengucapan, dan latihan tata bahasa." },
  { id: "elsa-speak", name: "ELSA Speak", url: "https://elsaspeak.com/", language: "Inggris", skill: "Berbicara dan pengucapan", cost: "Freemium", use: "Latihan pengucapan dengan penilaian suara." },
  { id: "anki", name: "Anki", url: "https://apps.ankiweb.net/", language: "Inggris", skill: "Kosakata", cost: "Gratis", use: "Kartu kosakata dengan pengulangan terjadwal." },
  { id: "youglish", name: "YouGlish", url: "https://youglish.com/", language: "Inggris", skill: "Mendengar", cost: "Freemium", use: "Contoh pengucapan kata dalam video dan konteks kalimat." },
  { id: "cambridge-dictionary", name: "Cambridge Dictionary", url: "https://dictionary.cambridge.org/", language: "Inggris", skill: "Kosakata dan pengucapan", cost: "Gratis", use: "Definisi, contoh kalimat, dan pengucapan Inggris Britania serta Amerika." },
  { id: "british-council", name: "British Council LearnEnglish", url: "https://learnenglish.britishcouncil.org/", language: "Inggris", skill: "Membaca, mendengar, dan tata bahasa", cost: "Freemium", use: "Materi berdasarkan level dan latihan keterampilan bahasa." },
  { id: "duolingo-english", name: "Duolingo", url: "https://www.duolingo.com/", language: "Inggris", skill: "Latihan harian", cost: "Freemium", use: "Latihan singkat kosakata, tata bahasa, mendengar, dan berbicara." },
];

export const OTHER_LANGUAGES = ["Jepang", "Korea", "Mandarin", "Arab", "Jerman", "Spanyol"] as const;

export const OTHER_LANGUAGE_TOOLS: LanguageTool[] = [
  { id: "duolingo-other", name: "Duolingo", url: "https://www.duolingo.com/", language: "Jepang, Korea, Mandarin, Arab, Jerman, Spanyol", skill: "Latihan harian", cost: "Freemium", use: "Latihan dasar untuk beberapa bahasa dalam satu akun." },
  { id: "memrise", name: "Memrise", url: "https://www.memrise.com/", language: "Jepang, Korea, Mandarin, Jerman, Spanyol", skill: "Kosakata dan mendengar", cost: "Freemium", use: "Kosakata dan frasa melalui video penutur asli." },
  { id: "bunpro", name: "Bunpro", url: "https://bunpro.jp/", language: "Jepang", skill: "Tata bahasa", cost: "Berbayar", use: "Latihan pola tata bahasa Jepang dengan pengulangan terjadwal." },
  { id: "wanikani", name: "WaniKani", url: "https://www.wanikani.com/", language: "Jepang", skill: "Kanji dan kosakata", cost: "Freemium", use: "Pembelajaran kanji dan kosakata secara bertahap." },
  { id: "ttmik", name: "Talk To Me In Korean", url: "https://talktomeinkorean.com/", language: "Korea", skill: "Tata bahasa dan mendengar", cost: "Freemium", use: "Pelajaran bahasa Korea dari tingkat dasar." },
  { id: "hellochinese", name: "HelloChinese", url: "https://www.hellochinese.cc/", language: "Mandarin", skill: "Latihan harian", cost: "Freemium", use: "Pelajaran Mandarin, karakter, dan pengucapan." },
  { id: "dw-german", name: "DW Learn German", url: "https://learngerman.dw.com/", language: "Jerman", skill: "Membaca dan mendengar", cost: "Gratis", use: "Kursus bahasa Jerman dari Deutsche Welle berdasarkan level." },
  { id: "spanishdict", name: "SpanishDict", url: "https://www.spanishdict.com/", language: "Spanyol", skill: "Kosakata dan tata bahasa", cost: "Freemium", use: "Kamus, konjugasi kata kerja, dan pelajaran bahasa Spanyol." },
];

export const PLACEMENT_TESTS = [
  { name: "British Council English Level Test", url: "https://www.britishcouncil.id/en/english/levels", note: "Tes level bahasa Inggris dari British Council." },
  { name: "Cambridge Test Your English", url: "https://www.cambridgeenglish.org/test-your-english/", note: "Tes singkat bahasa Inggris dari Cambridge English." },
];
