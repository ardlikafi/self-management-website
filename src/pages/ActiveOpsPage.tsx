import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { SintaStatus, ApplicationStatus } from "../types";
import { Modal } from "../components/ui/Modal";
import {
  TextReveal,
  PageTransition,
} from "../components/motion/ScrollMotion";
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

  // Form state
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
        return "bg-neutral-100 text-neutral-600 border-neutral-300";
      case "Applied":
        return "bg-blue-50 text-blue-700 border-blue-200";
      case "Interview":
        return "bg-orange-50 text-[#2447F9] border-orange-200 font-semibold";
      case "Offer":
        return "bg-emerald-50 text-emerald-700 border-emerald-200 font-semibold";
      case "Rejected":
        return "bg-red-50 text-red-600 border-red-200";
      default:
        return "bg-neutral-100 text-neutral-600 border-neutral-300";
    }
  };

  return (
    <PageTransition>
      <div className="bg-white min-h-screen py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-6">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="flex items-center justify-center gap-2 text-xs uppercase tracking-wider text-[#2447F9] font-sans font-semibold mb-3">
              <span className="w-1.5 h-1.5 bg-[#2447F9] rotate-45" />
              <span>Operasi Berjalan</span>
            </div>
            <TextReveal as="h1">
              <h1 className="font-display font-normal text-4xl sm:text-6xl text-[#111111] leading-tight">
                Operasi Berjalan &amp; Pelacakan Lamaran
              </h1>
            </TextReveal>
            <p className="mt-4 text-[#57575F] font-sans text-base max-w-2xl mx-auto">
              Sinkronisasi harian: Progres Tugas Akhir &amp; publikasi Sinta 2, pengerjaan proyek freelance aktif, serta log lamaran kerja.
            </p>
          </div>

          <div className="space-y-10">
            {/* Row 1: 2-Column Cards on #F5F3EF Band */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Panel 1: Academic & Sinta 2 */}
              <div className="rounded-[4px] border border-[#E5E2DC] bg-[#F5F3EF] p-8 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-[#E5E2DC] mb-6">
                    <div className="flex items-center gap-2.5">
                      <GraduationCap strokeWidth={1.5} className="w-5 h-5 text-[#2447F9]" />
                      <h2 className="font-sans font-semibold text-base text-[#111111]">
                        Akademik &amp; Sinta 2
                      </h2>
                    </div>
                    <span className="text-xs font-sans text-[#57575F] font-medium">
                      D4 Informatika Sem 7
                    </span>
                  </div>

                  {/* TA Slider */}
                  <div className="mb-6 space-y-2">
                    <div className="flex items-center justify-between text-xs font-sans text-[#57575F]">
                      <span>Progres Tugas Akhir (TA)</span>
                      <span className="font-semibold text-[#111111]">{academic.taProgress}%</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={academic.taProgress}
                      onChange={(e) => updateTaProgress(Number(e.target.value))}
                      className="w-full accent-[#111111] bg-[#E0DCD4] h-2 rounded-[2px] cursor-pointer"
                    />
                  </div>

                  {/* Sinta 2 Pipeline Steps */}
                  <div className="space-y-2 mb-6">
                    <div className="text-xs font-sans text-[#57575F]">Status Naskah Publikasi Jurnal:</div>
                    <div className="grid grid-cols-1 gap-2 font-sans text-xs">
                      {SINTA_STEPS.map((step, idx) => {
                        const isCurrent = academic.sintaStatus === step;
                        const stepIdx = SINTA_STEPS.indexOf(academic.sintaStatus);
                        const isPassed = idx < stepIdx;

                        return (
                          <button
                            key={step}
                            onClick={() => updateSintaStatus(step)}
                            className={`flex items-center justify-between px-4 py-2.5 rounded-[4px] border text-left transition-all ${
                              isCurrent
                                ? "bg-[#111111] text-white font-semibold border-[#111111] shadow-xs"
                                : isPassed
                                ? "bg-white border-[#DFDCD5] text-[#57575F]"
                                : "bg-white/60 border-[#E5E2DC] text-[#82828C] hover:text-[#111111] hover:border-[#DFDCD5]"
                            }`}
                          >
                            <span className="flex items-center gap-2">
                              <span className="text-[11px] opacity-60">0{idx + 1}.</span>
                              <span>{step}</span>
                            </span>
                            {isCurrent && (
                              <span className="w-1.5 h-1.5 bg-[#2447F9] rotate-45" />
                            )}
                            {isPassed && (
                              <CheckCircle2 strokeWidth={1.5} className="w-4 h-4 text-emerald-600" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Journal Meta */}
                <div className="pt-4 border-t border-[#E5E2DC] text-xs font-sans text-[#57575F] space-y-1">
                  <div>
                    <span className="text-[#82828C]">Target: </span>
                    <span className="text-[#111111] font-semibold">{academic.targetJournalName}</span>
                  </div>
                  <div>
                    <span className="text-[#82828C]">Deadline Submit: </span>
                    <span className="text-[#111111] font-semibold">{academic.targetSubmitDeadline}</span>
                  </div>
                </div>
              </div>

              {/* Panel 2: Active Freelance */}
              <div className="rounded-[4px] border border-[#E5E2DC] bg-[#F5F3EF] p-8 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-[#E5E2DC] mb-6">
                    <div className="flex items-center gap-2.5">
                      <Code strokeWidth={1.5} className="w-5 h-5 text-[#2447F9]" />
                      <h2 className="font-sans font-semibold text-base text-[#111111]">
                        Freelance Aktif
                      </h2>
                    </div>
                    <span className="text-xs font-sans text-[#57575F] font-medium">
                      In-Progress
                    </span>
                  </div>

                  <div className="mb-6">
                    <h3 className="font-sans font-semibold text-base text-[#111111]">
                      {freelance.projectName}
                    </h3>
                    <p className="text-xs text-[#57575F] mt-1 font-sans">
                      Klien: {freelance.client}
                    </p>
                  </div>

                  {/* Progress Slider */}
                  <div className="mb-6 space-y-2">
                    <div className="flex items-center justify-between text-xs font-sans text-[#57575F]">
                      <span>Progres Deliverable</span>
                      <span className="font-semibold text-[#111111]">{freelance.progress}%</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={freelance.progress}
                      onChange={(e) => updateFreelanceProgress(Number(e.target.value))}
                      className="w-full accent-[#111111] bg-[#E0DCD4] h-2 rounded-[2px] cursor-pointer"
                    />
                  </div>

                  {/* Next Milestone Note */}
                  <div className="p-4 rounded-[4px] bg-white border border-[#E5E2DC] text-xs font-sans shadow-xs">
                    <div className="text-[11px] uppercase tracking-wider text-[#2447F9] font-semibold mb-1">
                      Next Action / Sisa 20%:
                    </div>
                    <p className="text-[#111111] leading-relaxed">
                      {freelance.nextMilestone}
                    </p>
                  </div>
                </div>

                {/* Financial Meta */}
                <div className="pt-4 border-t border-[#E5E2DC] text-xs font-sans text-[#57575F] space-y-1">
                  <div className="flex justify-between">
                    <span className="text-[#82828C]">Estimasi Payout:</span>
                    <span className="text-[#111111] font-semibold">{freelance.payoutEstimation}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#82828C]">Target Selesai:</span>
                    <span className="text-[#111111] font-semibold">{freelance.deadline}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Row 2: Full-Width Application Pipeline Table Card */}
            <div className="rounded-[4px] border border-[#E5E2DC] bg-white p-8 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E5E2DC] mb-6">
                <div>
                  <div className="flex items-center gap-2">
                    <Briefcase strokeWidth={1.5} className="w-5 h-5 text-[#2447F9]" />
                    <h2 className="font-sans font-semibold text-lg text-[#111111]">
                      Pelacakan Lamaran &amp; Bids
                    </h2>
                  </div>
                  <p className="text-xs text-[#57575F] mt-1 font-sans">
                    Catatan pipeline lamaran corporate (JIIPE, Interbat, Japfa) dan tawaran Upwork global.
                  </p>
                </div>

                <button
                  onClick={() => setIsAddAppModalOpen(true)}
                  className="px-4 py-2 rounded-[4px] bg-[#111111] text-white text-xs font-semibold hover:bg-neutral-800 transition-colors flex items-center gap-1.5 self-start sm:self-auto shadow-xs"
                >
                  <Plus strokeWidth={2} className="w-3.5 h-3.5 text-[#2447F9]" />
                  <span>+ Catat Lamaran</span>
                </button>
              </div>

              {/* Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left font-sans text-xs">
                  <thead>
                    <tr className="border-b border-[#E5E2DC] text-[#82828C] uppercase tracking-wider text-[11px]">
                      <th className="py-3 px-3">Perusahaan / Klien</th>
                      <th className="py-3 px-3">Posisi</th>
                      <th className="py-3 px-3">Sumber</th>
                      <th className="py-3 px-3">Status</th>
                      <th className="py-3 px-3">Ekspektasi</th>
                      <th className="py-3 px-3 text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EAE7E1]">
                    {applications.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="py-8 text-center text-[#82828C]">
                          Belum ada daftar lamaran. Gunakan tombol Catat Lamaran untuk memulai pencatatan.
                        </td>
                      </tr>
                    ) : (
                      applications.map((app) => (
                        <tr key={app.id} className="hover:bg-[#F5F3EF]/60 transition-colors">
                          <td className="py-4 px-3 font-semibold text-[#111111]">
                            {app.company}
                          </td>
                          <td className="py-4 px-3 text-[#57575F]">
                            {app.role}
                          </td>
                          <td className="py-4 px-3 text-[#82828C]">
                            {app.portalOrChannel}
                          </td>
                          <td className="py-4 px-3">
                            <span
                              className={`inline-block px-2.5 py-0.5 rounded-[2px] border text-[11px] ${getStatusBadgeClass(
                                app.status
                              )}`}
                            >
                              {app.status}
                            </span>
                          </td>
                          <td className="py-4 px-3 text-[#57575F]">
                            {app.rateOrSalary || "-"}
                          </td>
                          <td className="py-4 px-3 text-right">
                            <div className="inline-flex items-center gap-2">
                              <select
                                value={app.status}
                                onChange={(e) =>
                                  updateApplicationStatus(app.id, e.target.value as ApplicationStatus)
                                }
                                className="bg-white border border-[#DFDCD5] text-[11px] rounded-[3px] px-2 py-1 focus:outline-none"
                              >
                                <option value="Wishlist">Wishlist</option>
                                <option value="Applied">Applied</option>
                                <option value="Interview">Interview</option>
                                <option value="Offer">Offer</option>
                                <option value="Rejected">Rejected</option>
                              </select>

                              <button
                                onClick={() => deleteApplication(app.id)}
                                className="text-[#82828C] hover:text-red-600 p-1 transition-colors"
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
            </div>
          </div>
        </div>

        {/* Add Application Modal */}
        <Modal
          isOpen={isAddAppModalOpen}
          onClose={() => setIsAddAppModalOpen(false)}
          title="Catat Lamaran / Bid Baru"
          subtitle="Simpan data lamaran kerja corporate atau bid freelance Upwork."
        >
          <form onSubmit={handleAddApp} className="space-y-4 font-sans">
            <div>
              <label className="block text-xs font-medium text-[#111111] mb-1.5">
                Perusahaan / Klien *
              </label>
              <input
                type="text"
                required
                value={appCompany}
                onChange={(e) => setAppCompany(e.target.value)}
                placeholder="Contoh: PT Freeport Indonesia Smelter Manyar"
                className="w-full rounded-[4px] bg-white border border-[#DFDCD5] p-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#111111] mb-1.5">
                Posisi / Role *
              </label>
              <input
                type="text"
                required
                value={appRole}
                onChange={(e) => setAppRole(e.target.value)}
                placeholder="Contoh: IT Infrastructure Specialist"
                className="w-full rounded-[4px] bg-white border border-[#DFDCD5] p-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-[#111111] mb-1.5">
                  Sumber peluang
                </label>
                <input
                  type="text"
                  value={appPortal}
                  onChange={(e) => setAppPortal(e.target.value)}
                  placeholder="LinkedIn / JobStreet"
                  className="w-full rounded-[4px] bg-white border border-[#DFDCD5] p-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#111111] mb-1.5">
                  Status
                </label>
                <select
                  value={appStatus}
                  onChange={(e) => setAppStatus(e.target.value as ApplicationStatus)}
                  className="w-full rounded-[4px] bg-white border border-[#DFDCD5] p-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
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
              <label className="block text-xs font-medium text-[#111111] mb-1.5">
                Ekspektasi Gaji / Rate
              </label>
              <input
                type="text"
                value={appSalary}
                onChange={(e) => setAppSalary(e.target.value)}
                placeholder="Rp 7.5M - 9M atau $25/jam"
                className="w-full rounded-[4px] bg-white border border-[#DFDCD5] p-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#111111] mb-1.5">
                Catatan
              </label>
              <textarea
                value={appNotes}
                onChange={(e) => setAppNotes(e.target.value)}
                rows={2}
                placeholder="Catatan interview, kontak HR, atau hal yang perlu dipersiapkan..."
                className="w-full rounded-[4px] bg-white border border-[#DFDCD5] p-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
              />
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setIsAddAppModalOpen(false)}
                className="px-4 py-2 rounded-[4px] text-xs text-[#57575F] hover:text-[#111111]"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-[4px] bg-[#111111] text-white font-semibold text-xs hover:bg-neutral-800 transition-colors shadow-xs"
              >
                Simpan Lamaran
              </button>
            </div>
          </form>
        </Modal>
      </div>
    </PageTransition>
  );
};
