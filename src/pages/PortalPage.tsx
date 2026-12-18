import React, { useState } from "react";
import { JellyRadio, JellyRadioOption } from "../components/ui/JellyRadio";
import { PortalCategory } from "../types";
import { useApp } from "../context/AppContext";
import { formatDate } from "../lib/utils";
import { Modal } from "../components/ui/Modal";
import { PageTransition } from "../components/motion/ScrollMotion";
import { SectionHeader } from "../components/ui/SectionHeader";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Input, Textarea } from "../components/ui/Input";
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
      <div className="bg-[#F8F6F1] py-8 sm:py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
          <SectionHeader
            eyebrow="Direktori Kanal Rekrutmen"
            title="Direktori Portal Pencari Kerja"
            description="Daftar kanal resmi perusahaan, platform freelance, dan komunitas untuk pengecekan berkala."
            action={
              <Button variant="primary" size="md" onClick={() => setIsAddModalOpen(true)}>
                <Plus strokeWidth={2} className="w-4 h-4 text-[#B65E44]" />
                <span>Tambah Portal</span>
              </Button>
            }
          />

          {/* Filter & Search Bar */}
          <Card padding="md" className="space-y-4">
            <div className="overflow-x-auto pb-1">
              <JellyRadio
                options={categoryOptions}
                value={selectedCategory}
                onChange={(cat) => setSelectedCategory(cat)}
              />
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-[#E4DDD3]">
              <div className="relative w-full sm:w-80">
                <Search strokeWidth={1.75} className="absolute left-3.5 top-2.5 w-4 h-4 text-[#8C857D]" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari portal, keyword, atau tag..."
                  className="pl-10"
                />
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
                <button
                  onClick={() => setOnlyBookmarked(!onlyBookmarked)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-medium transition-colors ${
                    onlyBookmarked
                      ? "bg-[#22211F] text-[#FFFDF9] border-[#22211F]"
                      : "bg-[#F8F6F1] border-[#E4DDD3] text-[#655F59] hover:text-[#22211F]"
                  }`}
                >
                  <Star strokeWidth={1.5} className={`w-3.5 h-3.5 ${onlyBookmarked ? "fill-[#B65E44] text-[#B65E44]" : ""}`} />
                  <span>Favorit ({state.portals.filter((p) => p.isBookmarked).length})</span>
                </button>
                <span className="text-xs text-[#655F59]">
                  {filteredPortals.length} portal
                </span>
              </div>
            </div>
          </Card>

          {/* Portal List */}
          <Card padding="none" className="overflow-hidden">
            {filteredPortals.length === 0 ? (
              <div className="py-14 text-center text-[#655F59] text-sm">
                Tidak ada portal yang cocok dengan kata kunci atau filter saat ini.
              </div>
            ) : (
              <div className="divide-y divide-[#E4DDD3]">
                {filteredPortals.map((portal) => (
                  <div
                    key={portal.id}
                    className="p-4 sm:px-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-[#F8F6F1]/80 transition-colors group"
                  >
                    <div className="flex items-start gap-3.5 min-w-[260px]">
                      <button
                        onClick={() => togglePortalBookmark(portal.id)}
                        className="mt-1 text-[#8C857D] hover:text-[#B65E44] transition-colors"
                        title={portal.isBookmarked ? "Hapus dari favorit" : "Tandai favorit"}
                      >
                        <Star
                          strokeWidth={1.5}
                          className={`w-4 h-4 ${
                            portal.isBookmarked ? "text-[#B65E44] fill-[#B65E44]" : ""
                          }`}
                        />
                      </button>

                      <div>
                        <a
                          href={portal.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-sm sm:text-base text-[#22211F] hover:text-[#B65E44] transition-colors inline-flex items-center gap-1.5"
                        >
                          <span>{portal.name}</span>
                          <ExternalLink strokeWidth={1.5} className="w-3.5 h-3.5 text-[#8C857D] group-hover:text-[#B65E44]" />
                        </a>
                        <div className="mt-1 flex flex-wrap items-center gap-1.5 text-xs text-[#655F59]">
                          <span className="font-medium text-[#22211F] bg-[#F1ECE3] px-2 py-0.5 rounded-md">
                            {portal.category}
                          </span>
                          {portal.tags.map((tag, i) => (
                            <span key={i} className="text-[#8C857D]">
                              · {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex-1 md:px-4 text-sm text-[#655F59] leading-relaxed">
                      {portal.strategicNote}
                    </div>

                    <div className="flex items-center gap-4 shrink-0 justify-between md:justify-end text-xs">
                      <div className="text-right text-[#655F59]">
                        <div>
                          {portal.lastCheckedAt ? (
                            <span className="text-[#22211F] font-medium">
                              Dicek {formatDate(portal.lastCheckedAt)}
                            </span>
                          ) : (
                            <span className="text-[#8C857D]">Belum dicek</span>
                          )}
                        </div>
                        <div className="text-[11px] text-[#8C857D]">
                          {portal.checkCount}x dicek
                        </div>
                      </div>

                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => markPortalChecked(portal.id)}
                      >
                        <CheckCircle strokeWidth={1.75} className="w-3.5 h-3.5 text-[#788A75]" />
                        <span>Dicek</span>
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>

        {/* Add Custom Portal Modal */}
        <Modal
          isOpen={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          title="Tambah Portal Loker Baru"
          subtitle="Portal baru akan langsung disimpan ke localStorage browser Anda."
        >
          <form onSubmit={handleCreatePortal} className="space-y-4 font-sans">
            <div>
              <label className="block text-xs font-medium text-[#22211F] mb-1.5">
                Nama Portal / Perusahaan *
              </label>
              <Input
                required
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Contoh: Petrokimia Gresik Karir"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#22211F] mb-1.5">
                URL Resmi *
              </label>
              <Input
                required
                value={newUrl}
                onChange={(e) => setNewUrl(e.target.value)}
                placeholder="https://karir.perusahaan.com"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#22211F] mb-1.5">
                Kategori
              </label>
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as Exclude<PortalCategory, "Semua">)}
                className="w-full rounded-xl bg-[#FFFDF9] border border-[#E4DDD3] px-3.5 py-2 text-sm text-[#22211F] focus:outline-none focus:border-[#B65E44]"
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
              <label className="block text-xs font-medium text-[#22211F] mb-1.5">
                Catatan Strategis
              </label>
              <Textarea
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                rows={2}
                placeholder="Alasan mengapa portal ini relevan..."
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#22211F] mb-1.5">
                Tags (Pisahkan dengan koma)
              </label>
              <Input
                value={newTags}
                onChange={(e) => setNewTags(e.target.value)}
                placeholder="BUMN, IT Staff, Relevan"
              />
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <Button type="button" variant="ghost" onClick={() => setIsAddModalOpen(false)}>
                Batal
              </Button>
              <Button type="submit" variant="primary">
                Simpan Portal
              </Button>
            </div>
          </form>
        </Modal>
      </div>
    </PageTransition>
  );
};
