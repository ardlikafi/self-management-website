import type { ReadinessArea } from "../types";

export interface MilestoneItem {
  id: string;
  phaseId: string;
  title: string;
  detail: string;
  due: string;
  evidence: string;
  area: ReadinessArea;
  links: { label: string; to: string }[];
}

export interface MilestonePhase {
  id: string;
  title: string;
  period: string;
  jangka: "6 bulan" | "12 bulan";
  summary: string;
}

export const READINESS_AREAS: { id: ReadinessArea; title: string; desc: string }[] = [
  { id: "portofolio", title: "Portofolio", desc: "Proyek live, studi kasus, README, dan demo." },
  { id: "skill", title: "Skill teknis", desc: "Latihan, pendalaman, pengujian, dan Git yang rapi." },
  { id: "pengalaman", title: "Pengalaman nyata", desc: "Klien, komunitas, magang, lomba, dan testimoni." },
  { id: "inggris", title: "Bahasa Inggris", desc: "Perkenalan, simulasi wawancara, dan tulisan." },
  { id: "lamaran", title: "Kesiapan lamaran", desc: "CV, LinkedIn, target, lamaran, dan tindak lanjut." },
  { id: "kebiasaan", title: "Kebiasaan kerja", desc: "Review mingguan, tenggat, dan catatan hasil jujur." },
];

export const MILESTONE_PHASES: MilestonePhase[] = [
  { id: "fase-0", title: "Fase 0 · Fondasi dan arah", period: "Desember 2026", jangka: "6 bulan", summary: "Kunci arah, rapikan bukti yang sudah ada, dan jaga TA serta jurnal." },
  { id: "fase-1", title: "Fase 1 · Bukti teknis", period: "Januari–Februari 2027", jangka: "6 bulan", summary: "Satu proyek unggulan live, studi kasus, dasar teknis, dan Inggris lisan." },
  { id: "fase-2", title: "Fase 2 · Pengalaman nyata", period: "Maret–April 2027", jangka: "6 bulan", summary: "Proyek nyata, tulisan terbit, CV, dan simulasi wawancara." },
  { id: "fase-3", title: "Fase 3 · Siap melamar", period: "Mei–Juni 2027", jangka: "6 bulan", summary: "Target perusahaan, lamaran terukur, dan paket lamaran lengkap." },
  { id: "fase-4", title: "Fase 4 · Pendalaman", period: "Juli–September 2027", jangka: "12 bulan", summary: "Satu pendalaman, jaringan praktisi, dan evaluasi respons pasar." },
  { id: "fase-5", title: "Fase 5 · Siap kerja penuh", period: "Oktober–Desember 2027", jangka: "12 bulan", summary: "Portofolio final, pengalaman nyata, dan sistem lamaran mingguan." },
];

const L = {
  language: { label: "Belajar Bahasa", to: "/language" },
  today: { label: "Today", to: "/today" },
  career: { label: "Career", to: "/karir" },
  knowledge: { label: "Knowledge Corner", to: "/knowledge" },
  resources: { label: "Resources", to: "/resources" },
  income: { label: "Income Lab", to: "/income" },
  projects: { label: "Projects", to: "/projects" },
  discover: { label: "Opportunities", to: "/discover" },
};

export const MILESTONES: MilestoneItem[] = [
  { id: "arah-utama", phaseId: "fase-0", title: "Kunci satu jalur utama dan satu cadangan", detail: "Jalur utama yang disarankan frontend dan UI engineering, karena bukti yang sudah ada paling kuat di sana.", due: "2026-12-31", evidence: "Catatan keputusan jalur utama dan cadangan", area: "lamaran", links: [L.career] },
  { id: "github-rapi", phaseId: "fase-0", title: "Rapikan profil dan empat repo GitHub terbaik", detail: "Bio satu kalimat, pin repo terbaik, README berisi masalah, peran, teknologi, tautan live, dan tangkapan layar.", due: "2026-12-31", evidence: "Tautan profil GitHub", area: "portofolio", links: [L.resources] },
  { id: "portofolio-awal", phaseId: "fase-0", title: "Buat halaman portofolio tiga proyek terbaik", detail: "Satu halaman sederhana yang bisa dibuka perekrut tanpa perlu bertanya.", due: "2026-12-31", evidence: "Tautan portofolio live", area: "portofolio", links: [L.projects] },
  { id: "baseline", phaseId: "fase-0", title: "Catat baseline skill dan bukti sekarang", detail: "Skill sekarang, bukti sekarang, target enam bulan, dan target dua belas bulan.", due: "2026-12-31", evidence: "Catatan baseline di milestone ini", area: "kebiasaan", links: [L.today] },
  { id: "ta-jurnal", phaseId: "fase-0", title: "Jaga revisi TA dan ritme jurnal", detail: "Ijazah dan publikasi adalah modal kerja, selesaikan tanpa mengorbankan kesehatan.", due: "2027-02-28", evidence: "Status TA dan jurnal terbaru", area: "kebiasaan", links: [L.projects] },
  { id: "proyek-unggulan", phaseId: "fase-1", title: "Selesaikan satu proyek unggulan sampai live", detail: "Proyek yang bisa didemokan dari awal sampai akhir, misalnya King Ardli Room sebagai studi kasus.", due: "2027-02-28", evidence: "Tautan demo live", area: "portofolio", links: [L.projects] },
  { id: "studi-kasus", phaseId: "fase-1", title: "Tulis dua studi kasus proyek", detail: "Masalah, proses, keputusan desain, hasil, dan pelajaran dari tiap proyek.", due: "2027-02-28", evidence: "Dua tautan studi kasus", area: "portofolio", links: [L.knowledge] },
  { id: "dasar-teknis", phaseId: "fase-1", title: "Kuasai dasar teknis yang sering ditanya", detail: "JavaScript dan TypeScript, React, Git, REST API, SQL dasar, pengujian dasar, dan aksesibilitas dasar.", due: "2027-02-28", evidence: "Catatan latihan dan proyek kecil", area: "skill", links: [L.resources] },
  { id: "latihan-algoritma", phaseId: "fase-1", title: "Selesaikan dua puluh latihan algoritma ringan", detail: "Tiga kali seminggu tiga puluh menit, fokus pola dasar bukan menghafal.", due: "2027-02-28", evidence: "Catatan dua puluh soal selesai", area: "skill", links: [L.resources] },
  { id: "inggris-perkenalan", phaseId: "fase-1", title: "Perkenalkan diri dan proyek dalam bahasa Inggris dua menit", detail: "Latihan dua puluh menit per hari sampai bisa tanpa membaca.", due: "2027-02-28", evidence: "Tautan atau catatan rekaman", area: "inggris", links: [L.language, L.today] },
  { id: "proyek-nyata-1", phaseId: "fase-2", title: "Selesaikan satu proyek nyata untuk klien atau komunitas", detail: "Web UMKM, landing page, atau dashboard kecil dengan tenggat dan testimoni.", due: "2027-04-30", evidence: "Tautan hasil dan testimoni", area: "pengalaman", links: [L.income, L.discover] },
  { id: "program-luar", phaseId: "fase-2", title: "Ikut satu hackathon, lomba, magang, atau beasiswa relevan", detail: "Pilih yang benar-benar menambah bukti, bukan sekadar sertifikat hadir.", due: "2027-04-30", evidence: "Bukti ikut dan hasil karya", area: "pengalaman", links: [L.discover] },
  { id: "tulisan-teknis", phaseId: "fase-2", title: "Terbitkan empat tulisan teknis atau proses", detail: "Blog sendiri, Dev.to, atau Hashnode, dari hal yang benar-benar dikerjakan.", due: "2027-04-30", evidence: "Empat tautan tulisan", area: "portofolio", links: [L.resources] },
  { id: "cv-linkedin", phaseId: "fase-2", title: "Perbarui CV satu halaman dan LinkedIn", detail: "Isi dengan bukti terbaru, bukan daftar mata kuliah.", due: "2027-04-30", evidence: "Tautan LinkedIn dan berkas CV", area: "lamaran", links: [L.career] },
  { id: "simulasi-wawancara", phaseId: "fase-2", title: "Lakukan dua simulasi wawancara", detail: "Satu teknis dan satu perilaku dengan metode STAR.", due: "2027-04-30", evidence: "Catatan masukan simulasi", area: "inggris", links: [L.language, L.career] },
  { id: "target-perusahaan", phaseId: "fase-3", title: "Susun tiga puluh perusahaan atau studio target", detail: "Urutkan dari yang paling cocok dengan bukti dan minat.", due: "2027-05-31", evidence: "Daftar target di Career", area: "lamaran", links: [L.career, L.discover] },
  { id: "lamaran-20", phaseId: "fase-3", title: "Kirim dan lacak dua puluh lamaran", detail: "Lima per minggu, tiap lamaran disesuaikan dan dicatat statusnya.", due: "2027-06-30", evidence: "Pipeline lamaran di Career", area: "lamaran", links: [L.career] },
  { id: "paket-lamaran", phaseId: "fase-3", title: "Siapkan paket lamaran lengkap", detail: "CV, portofolio, surat pengantar singkat, dan tautan demo.", due: "2027-06-30", evidence: "Tautan paket lamaran", area: "lamaran", links: [L.career] },
  { id: "live-coding", phaseId: "fase-3", title: "Latihan live coding dan penjelasan proyek sampai lancar", detail: "Jelaskan keputusan teknis dengan tenang sambil menulis kode.", due: "2027-06-30", evidence: "Catatan sesi latihan", area: "skill", links: [L.resources] },
  { id: "penghasilan-sampingan", phaseId: "fase-3", title: "Jaga satu jalur penghasilan sampingan tetap berjalan", detail: "Tanpa mengganggu lamaran dan TA, catat hasil apa adanya.", due: "2027-06-30", evidence: "Catatan Income Lab", area: "pengalaman", links: [L.income] },
  { id: "pendalaman-pilihan", phaseId: "fase-4", title: "Pilih satu pendalaman", detail: "Mobile Flutter, backend dasar, atau data dan AI terapan, sesuai respons pasar dan minat.", due: "2027-07-31", evidence: "Catatan keputusan pendalaman", area: "skill", links: [L.knowledge, L.resources] },
  { id: "proyek-pendalaman", phaseId: "fase-4", title: "Bangun satu proyek pendalaman sampai live", detail: "Proyek yang menunjukkan skill pendalaman secara nyata.", due: "2027-09-30", evidence: "Tautan proyek live", area: "skill", links: [L.projects] },
  { id: "sertifikasi-selektif", phaseId: "fase-4", title: "Ambil sertifikasi hanya bila gratis atau diminta lowongan target", detail: "Jangan membeli sertifikat demi terlihat sibuk.", due: "2027-09-30", evidence: "Sertifikat atau catatan keputusan melewati", area: "skill", links: [L.career] },
  { id: "masukan-praktisi", phaseId: "fase-4", title: "Minta masukan portofolio dari tiga praktisi", detail: "Komunitas, alumni, atau praktisi yang bersedia memberi masukan jujur.", due: "2027-09-30", evidence: "Catatan tiga masukan", area: "pengalaman", links: [L.resources] },
  { id: "evaluasi-lamaran", phaseId: "fase-4", title: "Evaluasi hasil lamaran dan perbaiki yang kurang", detail: "Lihat pola penolakan, lalu perbaiki CV, portofolio, atau skill.", due: "2027-09-30", evidence: "Catatan evaluasi tertulis", area: "lamaran", links: [L.career] },
  { id: "portofolio-final", phaseId: "fase-5", title: "Portofolio final empat sampai lima bukti kuat", detail: "Posisi yang dituju jelas dari bukti yang ditampilkan.", due: "2027-12-31", evidence: "Tautan portofolio final", area: "portofolio", links: [L.projects] },
  { id: "pengalaman-dua", phaseId: "fase-5", title: "Dua pengalaman nyata selesai dengan testimoni atau hasil terukur", detail: "Klien, komunitas, magang, atau kombinasi yang bisa diverifikasi.", due: "2027-12-31", evidence: "Dua bukti pengalaman", area: "pengalaman", links: [L.income] },
  { id: "inggris-kerja", phaseId: "fase-5", title: "Bahasa Inggris cukup untuk wawancara dan kerja remote dasar", detail: "Bisa menjelaskan proyek, bertanya, dan menulis pesan kerja sederhana.", due: "2027-12-31", evidence: "Catatan simulasi wawancara Inggris", area: "inggris", links: [L.language, L.career] },
  { id: "sistem-mingguan", phaseId: "fase-5", title: "Sistem lamaran dan freelance berjalan delapan minggu berturut-turut", detail: "Ritme mingguan yang tenang, bukan panik sesaat.", due: "2027-12-31", evidence: "Catatan review delapan minggu", area: "kebiasaan", links: [L.today, L.career] },
  { id: "review-tahunan", phaseId: "fase-5", title: "Review tahunan dan target tahun berikutnya", detail: "Apa yang terbukti, apa yang berhenti, dan fokus berikutnya.", due: "2027-12-31", evidence: "Catatan review tahunan", area: "kebiasaan", links: [L.today] },
];

export const WEEKLY_RHYTHM = [
  { title: "Senin–Jumat", detail: "60–90 menit: 30 menit skill, 30 menit proyek atau lamaran, 20 menit Inggris." },
  { title: "Sabtu", detail: "Blok 2–3 jam untuk proyek unggulan atau klien." },
  { title: "Minggu", detail: "Review 30 menit, tandai milestone, pilih tiga target minggu depan." },
  { title: "Setiap hari", detail: "Satu misi kecil saja, cukup satu." },
];
