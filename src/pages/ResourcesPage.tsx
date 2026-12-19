import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Bookmark, Briefcase, ExternalLink } from "lucide-react";
import { DirectorySection } from "../components/DirectorySection";
import { useApp } from "../context/AppContext";
import { isExpired } from "../lib/dailyChanges";

export const ResourcesPage: React.FC = () => {
  const { state } = useApp();
  const savedPortals = state.portals.filter((portal) => portal.isBookmarked && !isExpired(portal));
  const savedTracks = state.careerTracks.filter(
    (track) => (state.savedCareerTrackIds ?? []).includes(track.id) && !isExpired(track)
  );

  return (
    <>
      <DirectorySection section="resources" />
      <div className="mx-auto max-w-6xl px-4 pb-8 sm:px-6 lg:px-10">
        <div className="grid items-start gap-4 lg:grid-cols-2">
          <section aria-label="Portal peluang tersimpan" className="rounded-[16px] border border-black/[0.07] bg-white p-5 sm:p-7">
            <h2 className="flex items-center gap-2 text-[20px] font-semibold tracking-tight text-[#1B1426]">
              <Bookmark className="h-5 w-5 text-[#2447F9]" /> Portal tersimpan
            </h2>
            <p className="mt-1 text-[14px] font-light leading-relaxed text-[#34364A]">Daftar peluang aktif yang ditandai pada Opportunities.</p>
            {savedPortals.length === 0 ? (
              <p className="mt-4 text-[14.5px] font-light text-[#34364A]">Belum ada daftar pada bagian ini.</p>
            ) : (
              <ul className="mt-4 divide-y divide-[#212529]/[0.07]">
                {savedPortals.slice(0, 8).map((portal) => (
                  <li key={portal.id} className="flex flex-wrap items-center gap-3 py-3">
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[15px] font-medium text-[#1B1426]">{portal.name}</span>
                      <span className="block text-[13px] font-light text-[#34364A]">{portal.category}</span>
                    </span>
                    <a href={portal.url} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[#EEF2FF] px-4 text-[13.5px] font-medium text-[#3B2A63] transition hover:bg-[#E5E9F2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2447F9]">
                      Buka <ExternalLink className="h-4 w-4" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
            <Link to="/discover" className="mt-4 inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[#EEF2FF] px-4 text-[13.5px] font-medium text-[#3B2A63] transition hover:bg-[#E5E9F2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2447F9]">
              Kelola di Opportunities <ArrowRight className="h-4 w-4" />
            </Link>
          </section>
          <section aria-label="Jalur karier tersimpan" className="rounded-[16px] border border-black/[0.07] bg-white p-5 sm:p-7">
            <h2 className="flex items-center gap-2 text-[20px] font-semibold tracking-tight text-[#1B1426]">
              <Briefcase className="h-5 w-5 text-[#2447F9]" /> Jalur karier tersimpan
            </h2>
            <p className="mt-1 text-[14px] font-light leading-relaxed text-[#34364A]">Daftar jalur aktif yang ditandai pada Career. Daftar ini bukan lowongan aktif dan bukan jaminan penghasilan.</p>
            {savedTracks.length === 0 ? (
              <p className="mt-4 text-[14.5px] font-light text-[#34364A]">Belum ada daftar pada bagian ini.</p>
            ) : (
              <ul className="mt-4 divide-y divide-[#212529]/[0.07]">
                {savedTracks.map((track) => (
                  <li key={track.id} className="py-3">
                    <p className="text-[15px] font-medium text-[#1B1426]">{track.title}</p>
                    <p className="mt-0.5 text-[13px] font-light text-[#34364A]">{track.category}</p>
                  </li>
                ))}
              </ul>
            )}
            <Link to="/karir" className="mt-4 inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[#EEF2FF] px-4 text-[13.5px] font-medium text-[#3B2A63] transition hover:bg-[#E5E9F2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2447F9]">
              Buka Career <ArrowRight className="h-4 w-4" />
            </Link>
          </section>
        </div>
      </div>
    </>
  );
};
