import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { SintaStatus, ApplicationStatus } from "../types";
import { Modal } from "../components/ui/Modal";
import { PageTransition } from "../components/motion/ScrollMotion";
import { SectionHeader } from "../components/ui/SectionHeader";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Input, Textarea } from "../components/ui/Input";
import { EmptyState } from "../components/ui/EmptyState";
import {
  GraduationCap,
  Code,
  Briefcase,
  Plus,
  Trash2,
  CheckCircle2,
} from "lucide-react";

const SINTA_STEPS: SintaStatus[] = [
  "Hunting Jurnal",
  "Formatting",
  "Submitted",
  "Under Review",
  "LoA / Accepted",
];

export const ActiveOpsPage: React.FC = () => {
  const {
    state,
    updateTaProgress,
    updateSintaStatus,
    updateFreelanceProgress,
    addApplication,
    updateApplicationStatus,
    deleteApplication,
  } = useApp();

  const [isAddAppModalOpen, setIsAddAppModalOpen] = useState(false);

  const [appCompany, setAppCompany] = useState("");
  const [appRole, setAppRole] = useState("");
  const [appPortal, setAppPortal] = useState("JobStreet SEEK");
  const [appSalary, setAppSalary] = useState("");
  const [appNotes, setAppNotes] = useState("");
  const [appStatus, setAppStatus] = useState<ApplicationStatus>("Applied");

  const { academic, freelance, applications } = state.activeOps;

  const handleAddApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!appCompany.trim() || !appRole.trim()) return;

    addApplication({
      company: appCompany.trim(),
      role: appRole.trim(),
      portalOrChannel: appPortal.trim(),
      appliedDate: new Date().toISOString().slice(0, 10),
      status: appStatus,
      notes: appNotes.trim() || "Lamaran baru dicatat.",
      rateOrSalary: appSalary.trim(),
    });

    setAppCompany("");
    setAppRole("");
    setAppSalary("");
    setAppNotes("");
    setIsAddAppModalOpen(false);
  };

  const getStatusBadgeClass = (status: ApplicationStatus) => {
    switch (status) {
      case "Wishlist":
        return "bg-[#F1ECE3] text-[#655F59] border-[#E4DDD3]";
      case "Applied":
        return "bg-[#FFFDF9] text-[#22211F] border-[#D8CDBE]";
      case "Interview":
        return "bg-[#B65E44]/12 text-[#B65E44] border-[#B65E44]/30 font-semibold";
      case "Offer":
        return "bg-[#788A75]/15 text-[#788A75] border-[#788A75]/30 font-semibold";
      case "Rejected":
        return "bg-[#F8F6F1] text-[#8C857D] border-[#E4DDD3] line-through";
      default:
        return "bg-[#F1ECE3] text-[#655F59] border-[#E4DDD3]";
    }
  };

  return (
    <PageTransition>
      <div className="bg-[#F8F6F1] py-8 sm:py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          <SectionHeader
            eyebrow="Operasi Berjalan"
            title="Active Ops & Pelacakan Lamaran"
            description="Pantau progres Tugas Akhir, status publikasi Sinta 2, proyek freelance aktif, dan pipeline lamaran kerja."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Academic & Sinta 2 */}
            <Card padding="lg" className="flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-[#E4DDD3] mb-5">
                  <div className="flex items-center gap-2.5">
                    <GraduationCap strokeWidth={1.75} className="w-5 h-5 text-[#B65E44]" />
                    <h2 className="font-sans font-semibold text-base text-[#22211F]">
                      Akademik &amp; Sinta 2
                    </h2>
                  </div>
                  <span className="text-xs text-[#655F59] font-medium">
                    D4 Informatika Sem 7
                  </span>
                </div>

                <div className="mb-6 space-y-2">
                  <div className="flex items-center justify-between text-xs text-[#655F59]">
                    <span>Progres Tugas Akhir (TA)</span>
                    <span className="font-semibold text-[#22211F]">{academic.taProgress}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={academic.taProgress}
                    onChange={(e) => updateTaProgress(Number(e.target.value))}
                    className="w-full accent-[#B65E44] bg-[#F1ECE3] h-2 rounded-lg cursor-pointer"
                  />
                </div>

                <div className="space-y-2 mb-6">
                  <div className="text-xs text-[#655F59]">Status Naskah Publikasi:</div>
                  <div className="grid grid-cols-1 gap-1.5 text-xs">
                    {SINTA_STEPS.map((step, idx) => {
                      const isCurrent = academic.sintaStatus === step;
                      const stepIdx = SINTA_STEPS.indexOf(academic.sintaStatus);
                      const isPassed = idx < stepIdx;

                      return (
                        <button
                          key={step}
                          onClick={() => updateSintaStatus(step)}
                          className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl border text-left transition-all ${
                            isCurrent
                              ? "bg-[#22211F] text-[#FFFDF9] font-semibold border-[#22211F]"
                              : isPassed
                              ? "bg-[#F1ECE3]/70 border-[#E4DDD3] text-[#655F59]"
                              : "bg-[#F8F6F1] border-[#E4DDD3] text-[#8C857D] hover:text-[#22211F]"
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <span className="text-[11px] opacity-60">0{idx + 1}.</span>
                            <span>{step}</span>
                          </span>
                          {isCurrent && (
                            <span className="w-2 h-2 rounded-full bg-[#B65E44]" />
                          )}
                          {isPassed && (
                            <CheckCircle2 strokeWidth={1.75} className="w-4 h-4 text-[#788A75]" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E4DDD3] text-xs text-[#655F59] space-y-1">
                <div>
                  <span className="text-[#8C857D]">Target: </span>
                  <span className="text-[#22211F] font-medium">{academic.targetJournalName}</span>
                </div>
                <div>
                  <span className="text-[#8C857D]">Deadline Submit: </span>
                  <span className="text-[#22211F] font-medium">{academic.targetSubmitDeadline}</span>
                </div>
              </div>
            </Card>

            {/* Active Freelance */}
            <Card padding="lg" className="flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-[#E4DDD3] mb-5">
                  <div className="flex items-center gap-2.5">
                    <Code strokeWidth={1.75} className="w-5 h-5 text-[#788A75]" />
                    <h2 className="font-sans font-semibold text-base text-[#22211F]">
                      Freelance Aktif
                    </h2>
                  </div>
                  <span className="text-xs text-[#788A75] font-medium bg-[#788A75]/10 px-2.5 py-0.5 rounded-full">
                    Berjalan
                  </span>
                </div>

                <div className="mb-5">
                  <h3 className="font-sans font-semibold text-base text-[#22211F]">
                    {freelance.projectName}
                  </h3>
                  <p className="text-xs text-[#655F59] mt-1">
                    Klien: {freelance.client}
                  </p>
                </div>

                <div className="mb-6 space-y-2">
                  <div className="flex items-center justify-between text-xs text-[#655F59]">
                    <span>Progres Deliverable</span>
                    <span className="font-semibold text-[#22211F]">{freelance.progress}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={freelance.progress}
                    onChange={(e) => updateFreelanceProgress(Number(e.target.value))}
                    className="w-full accent-[#788A75] bg-[#F1ECE3] h-2 rounded-lg cursor-pointer"
                  />
                </div>

                <div className="p-4 rounded-xl bg-[#F8F6F1] border border-[#E4DDD3] text-xs">
                  <div className="text-[11px] uppercase tracking-wider text-[#B65E44] font-semibold mb-1">
                    Langkah Berikutnya:
                  </div>
                  <p className="text-[#22211F] leading-relaxed">
                    {freelance.nextMilestone}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E4DDD3] text-xs text-[#655F59] space-y-1">
                <div className="flex justify-between">
                  <span className="text-[#8C857D]">Estimasi Payout:</span>
                  <span className="text-[#22211F] font-medium">{freelance.payoutEstimation}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#8C857D]">Target Selesai:</span>
                  <span className="text-[#22211F] font-medium">{freelance.deadline}</span>
                </div>
              </div>
            </Card>
          </div>

          {/* Application Pipeline Table */}
          <Card padding="lg">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#E4DDD3] mb-5">
              <div>
                <div className="flex items-center gap-2">
                  <Briefcase strokeWidth={1.75} className="w-5 h-5 text-[#B65E44]" />
                  <h2 className="font-sans font-semibold text-base text-[#22211F]">
                    Pelacakan Lamaran &amp; Bids
                  </h2>
                </div>
                <p className="text-xs text-[#655F59] mt-1">
                  Catatan lamaran korporat maupun bid freelance yang sedang dipantau.
                </p>
              </div>

              <Button variant="primary" size="sm" onClick={() => setIsAddAppModalOpen(true)}>
                <Plus strokeWidth={2} className="w-3.5 h-3.5 text-[#B65E44]" />
                <span>Catat Lamaran</span>
              </Button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left font-sans text-xs">
                <thead>
                  <tr className="border-b border-[#E4DDD3] text-[#8C857D] uppercase tracking-wider text-[11px]">
                    <th className="py-3 px-3">Perusahaan / Klien</th>
                    <th className="py-3 px-3">Posisi</th>
                    <th className="py-3 px-3">Kanal</th>
                    <th className="py-3 px-3">Status</th>
                    <th className="py-3 px-3">Referensi Rate/Gaji</th>
                    <th className="py-3 px-3 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E4DDD3]/70">
                  {applications.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-8 text-center text-[#655F59]">
                        Belum ada lamaran dicatat. Klik "Catat Lamaran" untuk mulai melacak.
                      </td>
                    </tr>
                  ) : (
                    applications.map((app) => (
                      <tr key={app.id} className="hover:bg-[#F8F6F1]/70 transition-colors">
                        <td className="py-3.5 px-3 font-semibold text-[#22211F]">
                          {app.company}
                        </td>
                        <td className="py-3.5 px-3 text-[#655F59]">
                          {app.role}
                        </td>
                        <td className="py-3.5 px-3 text-[#8C857D]">
                          {app.portalOrChannel}
                        </td>
                        <td className="py-3.5 px-3">
                          <span
                            className={`inline-block px-2.5 py-0.5 rounded-full border text-[11px] ${getStatusBadgeClass(
                              app.status
                            )}`}
                          >
                            {app.status}
                          </span>
                        </td>
                        <td className="py-3.5 px-3 text-[#655F59]">
                          {app.rateOrSalary || "-"}
                        </td>
                        <td className="py-3.5 px-3 text-right">
                          <div className="inline-flex items-center gap-2">
                            <select
                              value={app.status}
                              onChange={(e) =>
                                updateApplicationStatus(app.id, e.target.value as ApplicationStatus)
                              }
                              className="bg-[#FFFDF9] border border-[#E4DDD3] text-[11px] rounded-lg px-2 py-1 text-[#22211F] focus:outline-none focus:border-[#B65E44]"
                            >
                              <option value="Wishlist">Wishlist</option>
                              <option value="Applied">Applied</option>
                              <option value="Interview">Interview</option>
                              <option value="Offer">Offer</option>
                              <option value="Rejected">Rejected</option>
                            </select>

                            <button
                              onClick={() => deleteApplication(app.id)}
                              className="text-[#8C857D] hover:text-[#B65E44] p-1 transition-colors"
                              title="Hapus"
                            >
                              <Trash2 strokeWidth={1.5} className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </Card>

          {/* Income Lab Preview (Phase 3 preparation using income-seeds.svg) */}
          <Card variant="raised" padding="lg">
            <EmptyState
              illustrationSrc="/assets/illustrations/income-seeds.svg"
              illustrationAlt="Income Lab Experiments"
              title="Income Lab (Disiapkan untuk Fase Berikutnya)"
              description="Ruang eksperimen affiliate, microstock, dan produk digital kecil beserta catatan waktu, biaya, dan pendapatan riil akan hadir di Phase 3."
              className="bg-[#FFFDF9]"
            />
          </Card>
        </div>

        {/* Add Application Modal */}
        <Modal
          isOpen={isAddAppModalOpen}
          onClose={() => setIsAddAppModalOpen(false)}
          title="Catat Lamaran / Bid Baru"
          subtitle="Simpan data lamaran kerja atau bid freelance untuk dipantau."
        >
          <form onSubmit={handleAddApp} className="space-y-4 font-sans">
            <div>
              <label className="block text-xs font-medium text-[#22211F] mb-1.5">
                Perusahaan / Klien *
              </label>
              <Input
                required
                value={appCompany}
                onChange={(e) => setAppCompany(e.target.value)}
                placeholder="Contoh: PT Freeport Indonesia Smelter Manyar"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#22211F] mb-1.5">
                Posisi / Role *
              </label>
              <Input
                required
                value={appRole}
                onChange={(e) => setAppRole(e.target.value)}
                placeholder="Contoh: IT Infrastructure Specialist"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-[#22211F] mb-1.5">
                  Kanal / Portal
                </label>
                <Input
                  value={appPortal}
                  onChange={(e) => setAppPortal(e.target.value)}
                  placeholder="LinkedIn / JobStreet"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#22211F] mb-1.5">
                  Status
                </label>
                <select
                  value={appStatus}
                  onChange={(e) => setAppStatus(e.target.value as ApplicationStatus)}
                  className="w-full rounded-xl bg-[#FFFDF9] border border-[#E4DDD3] px-3.5 py-2 text-sm text-[#22211F] focus:outline-none focus:border-[#B65E44]"
                >
                  <option value="Wishlist">Wishlist</option>
                  <option value="Applied">Applied</option>
                  <option value="Interview">Interview</option>
                  <option value="Offer">Offer</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#22211F] mb-1.5">
                Ekspektasi Gaji / Rate
              </label>
              <Input
                value={appSalary}
                onChange={(e) => setAppSalary(e.target.value)}
                placeholder="Rp 7.5M - 9M atau $25/jam"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#22211F] mb-1.5">
                Catatan
              </label>
              <Textarea
                value={appNotes}
                onChange={(e) => setAppNotes(e.target.value)}
                rows={2}
                placeholder="Catatan interview, kontak HR, atau tindak lanjut..."
              />
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <Button type="button" variant="ghost" onClick={() => setIsAddAppModalOpen(false)}>
                Batal
              </Button>
              <Button type="submit" variant="primary">
                Simpan Lamaran
              </Button>
            </div>
          </form>
        </Modal>
      </div>
    </PageTransition>
  );
};
