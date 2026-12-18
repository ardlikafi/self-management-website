/* Logika keputusan sinkronisasi snapshot, murni dan bisa diuji tanpa jaringan.
   Prinsipnya: tidak ada penimpaan diam-diam. Kalau lokal dan cloud sama-sama
   berubah sejak sinkronisasi terakhir, hasilnya konflik dan pengguna memilih. */

export type SyncDecision = "upload" | "download" | "synced" | "conflict";

export interface SyncDecisionInput {
  /** Snapshot cloud ada atau tidak. */
  cloudExists: boolean;
  /** Hash isi lokal sekarang. */
  localHash: string;
  /** Hash isi cloud sekarang, null bila cloud kosong. */
  cloudHash: string | null;
  /** Hash terakhir yang terbukti sama di lokal dan cloud, null bila belum pernah sinkron. */
  lastSyncedHash: string | null;
  /** Lokal masih data bawaan dan belum pernah diubah pengguna. */
  localIsDefault: boolean;
}

export function decideInitialSync(input: SyncDecisionInput): SyncDecision {
  const { cloudExists, localHash, cloudHash, lastSyncedHash, localIsDefault } = input;

  if (!cloudExists || cloudHash === null) return "upload";
  if (localHash === cloudHash) return "synced";
  if (localIsDefault) return "download";

  if (lastSyncedHash !== null) {
    // Lokal tidak berubah sejak sinkron terakhir, cloud berubah di perangkat lain.
    if (localHash === lastSyncedHash) return "download";
    // Cloud tidak berubah sejak sinkron terakhir, lokal yang berubah.
    if (cloudHash === lastSyncedHash) return "upload";
  }

  // Belum pernah sinkron dan keduanya berisi data berbeda,
  // atau keduanya berubah sejak sinkron terakhir.
  return "conflict";
}

/** JSON dengan kunci terurut, supaya urutan kunci jsonb Postgres tidak mengubah hash. */
export function stableStringify(value: unknown): string {
  if (value === null || typeof value !== "object") return JSON.stringify(value) ?? "null";
  if (Array.isArray(value)) return `[${value.map(stableStringify).join(",")}]`;
  const entries = Object.entries(value as Record<string, unknown>)
    .filter(([, v]) => v !== undefined)
    .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0));
  return `{${entries.map(([k, v]) => `${JSON.stringify(k)}:${stableStringify(v)}`).join(",")}}`;
}

/** Hash FNV-1a 32-bit, cukup untuk mendeteksi perubahan isi snapshot. */
export function hashState(value: unknown): string {
  const text = stableStringify(value);
  let hash = 0x811c9dc5;
  for (let i = 0; i < text.length; i += 1) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16).padStart(8, "0");
}
