export interface DatedEntry {
  discoveredAt?: string;
  expiresAt?: string;
}

export const isExpired = (entry: DatedEntry, today = new Date()): boolean => {
  if (!entry.expiresAt) return false;
  const expiry = new Date(`${entry.expiresAt.slice(0, 10)}T23:59:59`);
  return !Number.isNaN(expiry.getTime()) && expiry.getTime() < today.getTime();
};

export const dateKey = (date: Date): string =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

export interface DailySummary {
  date: string;
  added: number;
  expired: number;
  active: number;
  net: number;
  baseline: number;
}

export function dailySummary(entries: DatedEntry[], date = new Date()): DailySummary {
  const key = dateKey(date);
  const added = entries.filter((entry) => entry.discoveredAt?.slice(0, 10) === key).length;
  const expiredToday = entries.filter((entry) => entry.expiresAt?.slice(0, 10) === key && isExpired(entry, date)).length;
  const active = entries.filter((entry) => !isExpired(entry, date)).length;
  const baseline = entries.filter((entry) => !entry.discoveredAt).length;
  return { date: key, added, expired: expiredToday, active, net: added - expiredToday, baseline };
}

export function dailyHistory(entries: DatedEntry[], days = 7, today = new Date()): DailySummary[] {
  return Array.from({ length: days }, (_, index) => {
    const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() - index);
    const key = dateKey(date);
    const added = entries.filter((entry) => entry.discoveredAt?.slice(0, 10) === key).length;
    const expired = entries.filter((entry) => entry.expiresAt?.slice(0, 10) === key).length;
    const activeAtDayEnd = entries.filter((entry) => {
      const discovered = entry.discoveredAt?.slice(0, 10);
      if (discovered && discovered > key) return false;
      const expires = entry.expiresAt?.slice(0, 10);
      return !expires || expires >= key;
    }).length;
    return {
      date: key,
      added,
      expired,
      active: activeAtDayEnd,
      net: added - expired,
      baseline: entries.filter((entry) => !entry.discoveredAt).length,
    };
  });
}

export const formatDay = (key: string): string =>
  new Date(`${key}T00:00:00`).toLocaleDateString("id-ID", { weekday: "short", day: "numeric", month: "short" });
