import React, { useState } from "react";
import { JellyRadio, JellyRadioOption } from "../components/ui/JellyRadio";
import { PortalCategory, JobPortal } from "../types";
import { useApp } from "../context/AppContext";
import { formatDate } from "../lib/utils";
import { Modal } from "../components/ui/Modal";
import {
  TextReveal,
  StaggerContainer,
  StaggerItem,
  PageTransition,
} from "../components/motion/ScrollMotion";
import {
  ExternalLink,
  Star,
  Search,
  Plus,
  CheckCircle,
} from "lucide-react";

export const PortalPage: React.FC = () => {
  const { state, togglePortalBookmark, markPortalChecked, addCustomPortal } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<PortalCategory>("Semua");
  const [searchQuery, setSearchQuery] = useState("");
  const [onlyBookmarked, setOnlyBookmarked] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Form state for adding custom portal
  const [newName, setNewName] = useState("");
  const [newUrl, setNewUrl] = useState("");
  const [newCategory, setNewCategory] = useState<Exclude<PortalCategory, "Semua">>("Corporate Jatim & ATS");
  const [newNote, setNewNote] = useState("");
  const [newTags, setNewTags] = useState("");

  const categories: PortalCategory[] = [
    "Semua",
    "Mainstream Indo",
    "Corporate Jatim & ATS",
    "Freelance Lokal",
    "Freelance Global",
    "AI & Remote Tech",
    "Web3",
    "Underground & Komunitas",
  ];

  const categoryOptions: JellyRadioOption<PortalCategory>[] = categories.map((cat) => ({
    value: cat,
    label: cat,
    count:
      cat === "Semua"
        ? state.portals.length
        : state.portals.filter((p) => p.category === cat).length,
  }));

  const filteredPortals = state.portals.filter((portal) => {
    const matchesCategory =
      selectedCategory === "Semua" || portal.category === selectedCategory;
    const matchesSearch =
      portal.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      portal.strategicNote.toLowerCase().includes(searchQuery.toLowerCase()) ||
      portal.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesBookmark = !onlyBookmarked || portal.isBookmarked;

    return matchesCategory && matchesSearch && matchesBookmark;
  });

  const handleCreatePortal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newUrl.trim()) return;

    let validUrl = newUrl.trim();
    if (!validUrl.startsWith("http://") && !validUrl.startsWith("https://")) {
      validUrl = "https://" + validUrl;
    }

    addCustomPortal({
      name: newName.trim(),
      url: validUrl,
      category: newCategory,
      strategicNote: newNote.trim() || "Portal kustom yang ditambahkan sendiri.",
      tags: newTags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      isBookmarked: true,
    });

    setNewName("");
    setNewUrl("");
    setNewNote("");
    setNewTags("");
    setIsAddModalOpen(false);
  };

  return (
    <PageTransition>
      <div className="bg-white min-h-screen py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-6">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="flex items-center justify-center gap-2 text-xs uppercase tracking-wider text-[#2447F9] font-sans font-semibold mb-3">
              <span className="w-1.5 h-1.5 bg-[#2447F9] rotate-45" />
              <span>Direktori Terverifikasi</span>
            </div>
            <TextReveal as="h1">
              <h1 className="font-display font-normal text-4xl sm:text-6xl text-[#111111] leading-tight">
                Direktori Portal Pencari Kerja
              </h1>
            </TextReveal>
            <p className="mt-4 text-[#57575F] font-sans text-base max-w-2xl mx-auto">
              26+ kanal resmi terverifikasi: Corporate Jatim (JIIPE, Freeport, Interbat, Japfa), platform USD remote, hingga jaringan komunitas Dicoding &amp; GDG.
            </p>
          </div>

          {/* Sticky Bright Filter & Controls Bar */}
          <div className="sticky top-[72px] z-30 bg-white/95 backdrop-blur-md py-4 border-b border-[#E5E2DC] mb-8 space-y-4">
            <div className="overflow-x-auto pb-1">
              <JellyRadio
                options={categoryOptions}
                value={selectedCategory}
                onChange={(cat) => setSelectedCategory(cat)}
              />
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 font-sans">
              <div className="relative w-full sm:w-80">
                <Search strokeWidth={1.5} className="absolute left-3.5 top-2.5 w-4 h-4 text-[#82828C]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari portal, keyword, atau tag..."
                  className="w-full pl-10 pr-4 py-2 rounded-[4px] bg-[#F5F3EF] border border-[#DFDCD5] text-xs sm:text-sm text-[#111111] placeholder:text-[#82828C] focus:outline-none focus:border-[#111111]"
                />
              </div>

              <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
                <button
                  onClick={() => setOnlyBookmarked(!onlyBookmarked)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-[4px] border text-xs transition-colors ${
                    onlyBookmarked
                      ? "bg-[#111111] text-white font-semibold border-[#111111]"
                      : "bg-[#F5F3EF] border-[#DFDCD5] text-[#57575F] hover:text-[#111111]"
                  }`}
                >
                  <Star strokeWidth={1.5} className={`w-3.5 h-3.5 ${onlyBookmarked ? "fill-white" : ""}`} />
                  <span>Hanya Favorit ({state.portals.filter((p) => p.isBookmarked).length})</span>
                </button>

                <button
                  onClick={() => setIsAddModalOpen(true)}
                  className="px-4 py-2 rounded-[4px] bg-[#111111] text-white font-sans text-xs font-semibold hover:bg-neutral-800 transition-colors shadow-xs flex items-center gap-1.5"
                >
                  <Plus strokeWidth={2} className="w-3.5 h-3.5 text-[#2447F9]" />
                  <span>+ Tambah Portal</span>
                </button>
              </div>
            </div>
          </div>

          {/* Directory Index (Crisp White List with 1px dividers) */}
          <div className="border-t border-[#E5E2DC]">
            {filteredPortals.length === 0 ? (
              <div className="py-16 text-center text-[#82828C] font-sans text-sm">
                Tidak ada portal yang cocok dengan kriteria pencarian.
              </div>
            ) : (
              <StaggerContainer className="divide-y divide-[#EAE7E1]">
                {filteredPortals.map((portal) => (
                  <StaggerItem key={portal.id}>
                    <div className="py-5 px-3 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-[#F5F3EF]/60 transition-colors rounded-[3px] group">
                      {/* Left: Star, Name & Tags */}
                      <div className="flex items-start gap-4 min-w-[280px]">
                        <button
                          onClick={() => togglePortalBookmark(portal.id)}
                          className="mt-1 text-[#82828C] hover:text-[#111111] transition-colors"
                          title={portal.isBookmarked ? "Hapus dari favorit" : "Tandai favorit"}
                        >
                          <Star
                            strokeWidth={1.5}
                            className={`w-4 h-4 ${
                              portal.isBookmarked ? "text-[#2447F9] fill-[#2447F9]" : ""
                            }`}
                          />
                        </button>

                        <div>
                          <a
                            href={portal.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-sans font-semibold text-base text-[#111111] hover:text-[#2447F9] transition-colors inline-flex items-center gap-1.5"
                          >
                            <span>{portal.name}</span>
                            <ExternalLink strokeWidth={1.5} className="w-3.5 h-3.5 text-[#82828C] group-hover:text-[#2447F9]" />
                          </a>
                          <div className="mt-1 flex flex-wrap gap-2 text-xs text-[#57575F]">
                            <span className="font-medium text-[#111111]">{portal.category}</span>
                            {portal.tags.map((tag, i) => (
                              <span key={i} className="text-[#82828C]">
                                · {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Middle: Readable strategic note */}
                      <div className="flex-1 md:px-6 text-sm text-[#57575F] leading-relaxed font-sans">
                        {portal.strategicNote}
                      </div>

                      {/* Right: Last checked & check button */}
                      <div className="flex items-center gap-4 shrink-0 justify-between md:justify-end text-xs font-sans">
                        <div className="text-right text-[#57575F]">
                          <div>
                            {portal.lastCheckedAt ? (
                              <span className="text-[#111111] font-medium">
                                Dicek {formatDate(portal.lastCheckedAt)}
                              </span>
                            ) : (
                              <span>Belum dicek</span>
                            )}
                          </div>
                          <div className="text-[11px] text-[#82828C]">
                            {portal.checkCount}x verifikasi
                          </div>
                        </div>

                        <button
                          onClick={() => markPortalChecked(portal.id)}
                          className="px-3.5 py-1.5 rounded-[4px] bg-white border border-[#DFDCD5] text-xs font-semibold text-[#111111] hover:border-[#111111] hover:bg-[#F5F3EF] transition-all flex items-center gap-1.5 shadow-xs"
                        >
                          <CheckCircle strokeWidth={1.5} className="w-3.5 h-3.5 text-[#2447F9]" />
                          <span>Dicek</span>
                        </button>
                      </div>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            )}
          </div>
        </div>

        {/* Add Custom Portal Modal */}
        <Modal
          isOpen={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          title="Tambah Portal Loker Baru"
          subtitle="Portal baru akan langsung disimpan ke browser localStorage Anda."
        >
          <form onSubmit={handleCreatePortal} className="space-y-4 font-sans">
            <div>
              <label className="block text-xs font-medium text-[#111111] mb-1.5">
                Nama Portal / Perusahaan *
              </label>
              <input
                type="text"
                required
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Contoh: Petrokimia Gresik Karir"
                className="w-full rounded-[4px] bg-white border border-[#DFDCD5] p-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#111111] mb-1.5">
                URL Resmi *
              </label>
              <input
                type="text"
                required
                value={newUrl}
                onChange={(e) => setNewUrl(e.target.value)}
                placeholder="https://karir.perusahaan.com"
                className="w-full rounded-[4px] bg-white border border-[#DFDCD5] p-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#111111] mb-1.5">
                Kategori
              </label>
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as any)}
                className="w-full rounded-[4px] bg-white border border-[#DFDCD5] p-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
              >
                <option value="Corporate Jatim & ATS">Corporate Jatim & ATS</option>
                <option value="Mainstream Indo">Mainstream Indo</option>
                <option value="Freelance Lokal">Freelance Lokal</option>
                <option value="Freelance Global">Freelance Global</option>
                <option value="AI & Remote Tech">AI & Remote Tech</option>
                <option value="Web3">Web3</option>
                <option value="Underground & Komunitas">Underground & Komunitas</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#111111] mb-1.5">
                Catatan Strategis
              </label>
              <textarea
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                rows={2}
                placeholder="Alasan mengapa portal ini relevan untuk profil Ardli..."
                className="w-full rounded-[4px] bg-white border border-[#DFDCD5] p-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#111111] mb-1.5">
                Tags (Pisahkan dengan koma)
              </label>
              <input
                type="text"
                value={newTags}
                onChange={(e) => setNewTags(e.target.value)}
                placeholder="BUMN, IT Staff, Relevan"
                className="w-full rounded-[4px] bg-white border border-[#DFDCD5] p-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
              />
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="px-4 py-2 rounded-[4px] text-xs text-[#57575F] hover:text-[#111111]"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-[4px] bg-[#111111] text-white font-semibold text-xs hover:bg-neutral-800 transition-colors shadow-xs"
              >
                Simpan Portal
              </button>
            </div>
          </form>
        </Modal>
      </div>
    </PageTransition>
  );
};
