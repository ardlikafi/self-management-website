/** Practical checks to help Ardli decide what to do with a saved opportunity source. */
export function getOpportunityGuidance(category: string): string {
  if (category.includes("Corporate") || category.includes("Mainstream")) {
    return "Periksa kualifikasi, lokasi, tanggal penutupan, dan tautan lamaran resmi. Jika cocok, catat posisi serta tenggatnya.";
  }
  if (category.includes("Freelance")) {
    return "Tinjau lingkup kerja, biaya atau komisi, metode pembayaran, dan proses sengketa. Pilih proyek kecil dengan ruang lingkup yang jelas.";
  }
  if (category.includes("AI")) {
    return "Periksa jenis tugas, syarat seleksi, cara pembayaran, dan aturan penggunaan data sebelum mendaftar.";
  }
  if (category.includes("Web3")) {
    return "Telusuri identitas penyelenggara dan syarat pencairan. Hindari biaya pendaftaran serta tautan yang belum kamu verifikasi.";
  }
  if (category.includes("Komunitas")) {
    return "Cari reputasi komunitas dan aturan kegiatannya. Jangan bagikan dokumen pribadi atau membayar biaya bergabung sebelum yakin.";
  }
  return "Baca syarat terbaru di situsnya, lalu catat satu langkah realistis yang bisa kamu lakukan minggu ini.";
}
