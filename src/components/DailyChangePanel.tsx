import React, { useState } from "react";
import { ChevronDown, History } from "lucide-react";
import { dailyHistory, dailySummary, formatDay, type DatedEntry } from "../lib/dailyChanges";

export const DailyChangePanel: React.FC<{ entries: DatedEntry[]; label: string }> = ({ entries, label }) => {
  const [open, setOpen] = useState(false);
  const today = dailySummary(entries);
  const history = dailyHistory(entries, 7);
  const signed = (value: number) => (value > 0 ? `+${value}` : `${value}`);

  return (
    <section aria-label={`Ringkasan perubahan harian ${label}`} className="mt-5 rounded-[16px] border border-[#111827]/[0.08] bg-white px-5 py-4 shadow-[0_1px_2px_rgba(37,39,72,.04),0_10px_28px_-18px_rgba(70,83,194,.18)]">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <div className="min-w-0">
          <p className="text-[12px] font-medium uppercase tracking-[0.06em] text-[#2447F9]">Perubahan hari ini</p>
          <p className="mt-0.5 text-[15px] font-light text-[#34364A]">
            <strong className="font-semibold text-[#0B5C40]">+{today.added} baru hari ini</strong>
            {" · "}
            <strong className="font-semibold text-[#B33A28]">-{today.expired} kedaluwarsa</strong>
            {" · "}
            <strong className="font-semibold text-[#1B1426]">{today.active} aktif</strong>
            {" · bersih "}
            <strong className="font-semibold text-[#1B1426]">{signed(today.net)}</strong>
          </p>
          {today.baseline > 0 && (
            <p className="mt-0.5 text-[12.5px] font-light text-[#6B7280]">{today.baseline} daftar data awal tanpa tanggal ditemukan tidak dihitung sebagai tambahan hari ini.</p>
          )}
        </div>
        <button
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          className="ml-auto inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[#EEF2FF] px-4 text-[13.5px] font-medium text-[#3B2A63] transition hover:bg-[#E5E9F2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2447F9]"
        >
          <History className="h-4 w-4" /> Riwayat 7 hari
          <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
        </button>
      </div>
      {open && (
        <ul className="mt-4 divide-y divide-[#212529]/[0.07] border-t border-[#212529]/[0.07]">
          {history.map((day) => (
            <li key={day.date} className="flex flex-wrap items-center gap-x-5 gap-y-1 py-2.5 text-[13.5px] font-light text-[#34364A]">
              <span className="w-28 shrink-0 font-medium text-[#1B1426]">{formatDay(day.date)}</span>
              <span className="tabular-nums text-[#0B5C40]">+{day.added} baru</span>
              <span className="tabular-nums text-[#B33A28]">-{day.expired} kedaluwarsa</span>
              <span className="tabular-nums">{day.active} aktif</span>
              <span className="tabular-nums">bersih {signed(day.net)}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};
